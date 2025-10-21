from flask import g, current_app
from datetime import datetime
from sqlalchemy import and_
from sqlalchemy.orm import joinedload
from ..schema.budgeting import (
    ExpenseRequest,
    IncomeRequest,
    ExpenseResponse,
    ExpenseUpdate,
    IncomeUpdate,
)
from ..models.expense import Expense
from ..models.income import Income
from backend.portfolio.models.property import Property
from ..models.basiq_user import BasiqUser
from ...user.models.group import Groups
from backend.extensions import db
from backend.utilities.exceptions import CustomException
from ..services.basiq_intgration import BasiqIntegration
from ..services.budgeting_ai import AIAnalysis


class Budgeting:
    @staticmethod
    def get_target_user_id():
        if (
            hasattr(g, "tenant")
            and g.tenant
            and hasattr(g, "user")
            and g.tenant.user_id != g.user.id
        ):
            return g.tenant.user_id
        else:
            return g.user.id

    @staticmethod
    def can_modify_data():
        """
        Check if current user has permission to modify (create/update/delete) data
        - Admin: Full CRUD
        - Partner: Full CRUD
        - Advisor: Read-only (no modification)
        - Regular users: CRUD on their own data
        """
        if g.group.group in [Groups.ADMIN, Groups.PARTNER]:
            return True
        elif g.group.group == Groups.ADVISOR:
            return False
        else:
            # Regular users can modify their own data
            return True

    @staticmethod
    def get_created_by_user_id():
        return g.user.id

    @staticmethod
    def integrate_bank_details():
        if not Budgeting.can_modify_data():
            raise CustomException("Advisor cannot Integrate Bank", 403)
        app_user_id = Budgeting.get_target_user_id()
        basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
        access_token = basiq.generate_access_token()
        users_list = basiq.get_user_list(access_token=access_token)

        existing_user = next(
            (
                user
                for user in users_list.get("data", [])
                if user["email"].lower() == g.user.email.lower()
            ),
            None,
        )

        if existing_user:
            user_id = existing_user["id"]

            consents = basiq.get_consents_list(user_id, access_token)
            accounts = basiq.get_account_list(user_id, access_token)

            # If approved consent exists but no accounts are linked
            if (
                consents.get("data")
                and any(
                    consent.get("status") == "active" for consent in consents["data"]
                )
                and (not accounts.get("data") or len(accounts["data"]) == 0)
            ):
                # DELETE ALL APPROVED CONSENTS
                for consent in consents["data"]:
                    if consent.get("status") == "active":
                        basiq.delete_consent(user_id, consent["id"], access_token)

                # GENERATE NEW AUTH LINK FOR RETRY
                auth_link = basiq.create_auth_link(
                    user_id=user_id,
                    mobile_number=g.user.phone_number,
                    access_token=access_token,
                )

                return {
                    "basiq_user_id": user_id,
                    "auth_link": auth_link.get("links")["public"],
                    "message": "Please try linking your accounts again",
                    "retry": True,
                }

        else:
            user = basiq.create_user(
                email=g.user.email,
                mobile_number=g.user.phone_number,
                access_token=access_token,
            )
            user_id = user["id"]
            basiq_user = BasiqUser(user_id=app_user_id, basiq_user_id=user_id)
            db.session.add(basiq_user)
        db.session.commit()

        auth_link = basiq.create_auth_link(
            user_id=user_id,
            mobile_number=g.user.phone_number,
            access_token=access_token,
        )

        return {
            "basiq_user_id": user_id,
            "auth_link": auth_link.get("links")["public"],
            "message": "Please complete the bank linking process",
        }

    @staticmethod
    def _get_financial_data(user_id, frequency):
        start_date, end_date = Budgeting_formula.time_duration(frequency)
        target_user_id = Budgeting.get_target_user_id()
        income_filter = [Income.user_id == user_id]
        expense_filter = [Expense.user_id == user_id]
        if start_date:
            income_filter.append(Income.created_at >= start_date)
            expense_filter.append(Expense.created_at >= start_date)
        if end_date:
            income_filter.append(Income.created_at <= end_date)
            expense_filter.append(Expense.created_at <= end_date)
        all_income = db.session.query(Income).filter(*income_filter).all()
        all_expenses = db.session.query(Expense).filter(*expense_filter).all()
        income_list = [
            {"name": i.name, "amount": float(i.amount), "category": i.category}
                for i in all_income
        ]

        expense_list = [
            {
                "name": e.name,
                "amount": float(e.amount),
                "category": e.category,
                "is_essential": e.is_essential,
            }
            for e in all_expenses
        ]

        income = sum(i["amount"] for i in income_list)
        total_expense = sum(e["amount"] for e in expense_list)
        essential_expenses = sum(
            e["amount"] for e in expense_list if e["is_essential"]
        )

        non_essential_filter = and_(
            Expense.user_id == target_user_id,
            Expense.is_essential == False,  # noqa: E712
            Expense.created_at.between(start_date, end_date),
        )

        breakdown = {}
        for e in expense_list:
            if not e["is_essential"]:
                key = (e["name"].lower(), e["category"].lower())
                breakdown[key] = breakdown.get(key, 0) + e["amount"]

        expense_breakdown = [
            {"name": name, "category": cat, "amount": amt}
            for (name, cat), amt in breakdown.items()
        ]
        if essential_expenses and essential_expenses > 0:
            emergency_buffer = essential_expenses * 6
        elif total_expense and total_expense > 0:
            emergency_buffer = total_expense * 6
        elif income and income > 0:
            emergency_buffer = income * 0.20
        else:
            emergency_buffer = 0.0
        surplus = income - total_expense
        available_investable = max((surplus - emergency_buffer) * 0.7, 0)

        return {
            "income": income,
            "total_expense": total_expense,
            "essential_expenses": essential_expenses,
            "expense_breakdown": expense_breakdown,
            "emergency_buffer": emergency_buffer,
            "surplus": surplus,
            "available_investable": available_investable,
            "income_list": income_list,
            "expense_list": expense_list,
        }

    @staticmethod
    def _get_ai_analysis(financial_data):
        ai = AIAnalysis()
        return ai.get_ai_analysis(
            income=financial_data["income_list"],
            expenses=financial_data["expense_list"],
            surplus=financial_data["surplus"],
            emergency_buffer=financial_data["emergency_buffer"],
            available_investable=financial_data["available_investable"],
            expense_breakdown=financial_data["expense_breakdown"],
        )

    @staticmethod
    def calculate_surplus(frequency, user_id=None):
        if not user_id:
            user_id = Budgeting.get_target_user_id()

        financial_data = Budgeting._get_financial_data(user_id, frequency)
        financial_data["analysis"] = Budgeting._get_ai_analysis(financial_data)

        return {
            "total_income": financial_data["income"],
            "total_expense": financial_data["total_expense"],
            "surplus": financial_data["surplus"],
            "available_investable": financial_data["available_investable"],
            "analysis": financial_data["analysis"],
        }

    @staticmethod
    def calculate_combined_surplus(members: list, frequency: str):
        combined = {"total_income": 0.0, "total_expense": 0.0, "members": []}

        for member in members:
            member_data = Budgeting.calculate_surplus(frequency, member.id)
            combined["total_income"] += member_data["total_income"]
            combined["total_expense"] += member_data["total_expense"]
            combined["members"].append(
                {"user_id": member.id, "name": member.full_name, **member_data}
            )

        combined["surplus"] = combined["total_income"] - combined["total_expense"]
        combined["available_investable"] = max(
            (combined["surplus"] - (combined["total_expense"] * 1)) * 0.7, 0
        )
        combined["analysis"] = Budgeting._get_ai_analysis(
            {
                "income": combined["total_income"],
                "total_expense": combined["total_expense"],
                "surplus": combined["surplus"],
                "emergency_buffer": combined["total_expense"] * 1,
                "available_investable": combined["available_investable"],
                "expense_breakdown": [],  # Not used in combined analysis
            }
        )

        return combined

    @staticmethod
    def get_finances(frequency: str, view_mode: str):
        if view_mode == "family":
            if not g.user.household:
                raise CustomException("No household found for family view", 400)

            result = Budgeting.calculate_combined_surplus(
                g.user.household.members, frequency
            )
            result.update(
                {
                    "view_mode": "family",
                    "is_household": True,
                }
            )
        else:
            result = Budgeting.calculate_surplus(frequency)
            result.update(
                {
                    "view_mode": "individual",
                    "is_household": False,
                }
            )

        return result

    @staticmethod
    def _get_property_id(user_id, property_name):
        if not property_name:
            return None

        property = Property.query.filter_by(name=property_name, user_id=user_id).first()
        if not property:
            raise CustomException("Property not found or access denied", 404)
        return property.id

    @staticmethod
    def add_expense(data):
        if not Budgeting.can_modify_data():
            raise CustomException("Advisor cannot create expenses", 403)

        target_user_id = Budgeting.get_target_user_id()
        created_by_user_id = Budgeting.get_created_by_user_id()
        property_id = Budgeting._get_property_id(target_user_id, data.property)

        expense = Expense(
            user_id=target_user_id,
            created_by_user_id=created_by_user_id,
            property_id=property_id,
            name=data.name,
            risk_level="Low",
            amount=data.amount,
            category=data.category,
            is_recurring=data.is_recurring,
            is_essential=data.is_essential,
            is_debt_payment=data.is_debt_payment,
            frequency=data.frequency,
        )

        db.session.add(expense)
        db.session.commit()
        return {
            "detail": f"{expense.name} expense added successfully",
            "expense": {
                "id": expense.id,
                "name": expense.name,
                "risk_level": None,
                "amount": expense.amount,
                "category": expense.category,
                "property": data.property or None,
                "frequency": expense.frequency,
                "is_recurring": expense.is_recurring,
                "is_essential": expense.is_essential,
                "is_debt_payment": expense.is_debt_payment,
                "user_id": expense.user_id,
                "created_by_user_id": expense.created_by_user_id,
                "created_by_user_name": expense.created_by_user.full_name
                if expense.created_by_user
                else expense.created_by_user.email,
            },
        }

    @staticmethod
    def add_income(data):
        if not Budgeting.can_modify_data():
            raise CustomException("Advisor cannot create income", 403)

        target_user_id = Budgeting.get_target_user_id()
        created_by_user_id = Budgeting.get_created_by_user_id()
        property_id = Budgeting._get_property_id(target_user_id, data.property)

        income = Income(
            user_id=target_user_id,
            created_by_user_id=created_by_user_id,
            property_id=property_id,
            name=data.name,
            amount=data.amount,
            category=data.category,
            is_recurring=data.is_recurring,
            frequency=data.frequency,
        )
        db.session.add(income)
        db.session.commit()
        return {
            "detail": f"{income.name} income added successfully",
            "income": {
                "id": income.id,
                "name": income.name,
                "amount": float(income.amount),
                "category": income.category,
                "property": data.property or None,
                "frequency": income.frequency,
                "is_recurring": income.is_recurring,
                "user_id": income.user_id,
                "created_by_user_id": income.created_by_user_id,
                "created_by_user_name": income.created_by_user.full_name
                if income.created_by_user
                else income.created_by_user.email,
            },
        }

    @staticmethod
    def _partial_update(model_instance, update_data, relationship_fields=None):
        if relationship_fields is None:
            relationship_fields = {}

        update_dict = {}
        for field, value in update_data.dict(exclude_unset=True).items():
            if value is not None:
                if field in relationship_fields:
                    related_model = relationship_fields[field]["model"]
                    filter_by = {relationship_fields[field]["field"]: value}
                    related_instance = related_model.query.filter_by(
                        **filter_by
                    ).first()
                    if not related_instance:
                        raise CustomException(f"{field} not found", 404)
                    update_dict[relationship_fields[field]["target_field"]] = (
                        related_instance.id
                    )
                else:
                    update_dict[field] = value

        for key, value in update_dict.items():
            setattr(model_instance, key, value)

    @staticmethod
    def update_expense(expense_id: int, data: ExpenseUpdate) -> dict:
        if not Budgeting.can_modify_data():
            raise CustomException("Advisor cannot update expenses", 403)
        user_ids = Budgeting.get_target_user_id()
        expense_query = Expense.query.options(
            joinedload(Expense.created_by_user)
        ).filter(Expense.id == expense_id, Expense.user_id == user_ids)

        expense = expense_query.first()

        if not expense:
            raise CustomException("Expense not found or access denied", 404)

        Budgeting._partial_update(
            expense,
            data,
            relationship_fields={
                "property": {
                    "model": Property,
                    "field": "name",
                    "target_field": "property_id",
                }
            },
        )

        db.session.commit()
        response_data = {
            "id": expense.id,
            "name": expense.name,
            "risk_level": expense.risk_level,
            "amount": float(expense.amount),
            "category": expense.category,
            "property": expense.property.name if expense.property else None,
            "frequency": expense.frequency,
            "is_recurring": expense.is_recurring,
            "is_essential": expense.is_essential,
            "is_debt_payment": expense.is_debt_payment,
            "user_id": expense.user_id,
            "created_by_user_id": expense.created_by_user_id,
            "created_by_user_name": expense.created_by_user.full_name
            if expense.created_by_user
            else "System",
        }
        return response_data

    @staticmethod
    def update_income(income_id: int, data: IncomeUpdate) -> dict:
        if not Budgeting.can_modify_data():
            raise CustomException("Advisor cannot update income", 403)
        user_ids = Budgeting.get_target_user_id()
        income_query = Income.query.options(joinedload(Income.created_by_user)).filter(
            Income.id == income_id, Income.user_id == user_ids
        )
        income = income_query.first()
        if not income:
            raise CustomException("Income not found or access denied", 404)
        Budgeting._partial_update(
            income,
            data,
            relationship_fields={
                "property": {
                    "model": Property,
                    "field": "name",
                    "target_field": "property_id",
                }
            },
        )

        db.session.commit()

        response_data = {
            "id": income.id,
            "name": income.name,
            "amount": float(income.amount),
            "category": income.category,
            "property": income.property.name if income.property else None,
            "frequency": income.frequency,
            "is_recurring": income.is_recurring,
            "user_id": income.user_id,
            "created_by_user_id": income.created_by_user_id,
            "created_by_user_name": income.created_by_user.full_name
            if income.created_by_user
            else "System",
        }
        return response_data

    @staticmethod
    def list_income(frequency):
        target_user_id = Budgeting.get_target_user_id()
        start_date, end_date = Budgeting_formula.time_duration(frequency)

        income_query = Income.query.options(joinedload(Income.created_by_user)).filter(
            and_(
                Income.user_id == target_user_id,
                Income.frequency == frequency,
                Income.created_at >= start_date,
                Income.created_at <= end_date,
            )
        )
        incomes = income_query.all()

        income_responses = []
        for income in incomes:
            income_data = {
                "id": income.id,
                "name": income.name,
                "amount": float(income.amount),
                "category": income.category,
                "property": income.property.name if income.property else None,
                "frequency": income.frequency,
                "is_recurring": income.is_recurring,
                "user_id": income.user_id,
                "created_by_user_id": income.created_by_user_id,
                "created_by_user_name": income.created_by_user.full_name
                if income.created_by_user
                else "System",
            }
            income_responses.append(income_data)

        return {
            "incomes": income_responses,
            "total_incomes": len(incomes),
            "date_range": {
                "start": start_date.isoformat(),
                "end": end_date.isoformat(),
            },
        }

    @staticmethod
    def list_expense(frequency, is_essential):
        user_ids = Budgeting.get_target_user_id()
        start_date, end_date = Budgeting_formula.time_duration(frequency)

        expense_query = Expense.query.options(
            joinedload(Expense.created_by_user)
        ).filter(
            and_(
                Expense.user_id == user_ids,
                Expense.frequency == frequency,
                Expense.is_essential == is_essential,
                Expense.created_at >= start_date,
                Expense.created_at <= end_date,
            )
        )
        expenses = expense_query.all()

        expense_responses = []
        for expense in expenses:
            # First create a dict with all fields except the problematic one
            expense_dict = {
                "id": expense.id,
                "name": expense.name,
                "risk_level": expense.risk_level,
                "amount": float(expense.amount),
                "category": expense.category,
                "property": expense.property.name if expense.property else None,
                "frequency": expense.frequency,
                "is_recurring": expense.is_recurring,
                "is_essential": expense.is_essential,
                "is_debt_payment": expense.is_debt_payment,
                "user_id": expense.user_id,
                "created_by_user_id": expense.created_by_user_id,
            }

            # Then validate and add the extra field
            expense_response = ExpenseResponse(**expense_dict)
            expense_response_dict = expense_response.model_dump()
            expense_response_dict["created_by_user_name"] = (
                expense.created_by_user.full_name
                if expense.created_by_user
                else "System"
            )

            expense_responses.append(expense_response_dict)

        return {
            "expenses": expense_responses,
            "total_expenses": len(expenses),
            "date_range": {
                "start": start_date.isoformat(),
                "end": end_date.isoformat(),
            },
        }

    @staticmethod
    def delete_expense(expense_id: int):
        if not Budgeting.can_modify_data():
            raise CustomException("Advisor cannot delete expenses", 403)

        user_ids = Budgeting.get_target_user_id()
        expense_query = Expense.query.filter(
            Expense.id == expense_id, Expense.user_id == user_ids
        )

        expense = expense_query.first()

        if not expense:
            raise CustomException("Expense not found or access denied", 404)

        db.session.delete(expense)
        db.session.commit()
        return {"detail": "Expense deleted successfully"}

    @staticmethod
    def delete_income(income_id: int):
        if not Budgeting.can_modify_data():
            raise CustomException("Advisor cannot delete income", 403)

        user_ids = Budgeting.get_target_user_id()
        income_query = Income.query.filter(
            Income.id == income_id, Income.user_id == user_ids
        )

        income = income_query.first()

        if not income:
            raise CustomException("Income not found or access denied", 404)

        db.session.delete(income)
        db.session.commit()
        return {"detail": "Income deleted successfully"}


class Budgeting_formula:
    @staticmethod
    def time_duration(frequency):
        end_date = datetime.utcnow()
        start_date = (
            end_date.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
            if frequency == "Monthly"
            else end_date.replace(
                month=1, day=1, hour=0, minute=0, second=0, microsecond=0
            )
        )
        return start_date, end_date

    @staticmethod
    def calculate_dsr(frequency, user_id):
        user_ids = Budgeting.get_target_user_id()
        start_date, end_date = Budgeting_formula.time_duration(frequency)

        income_filter = and_(
            Income.created_at.between(start_date, end_date),
        )
        if user_ids is not None:
            income_filter = and_(income_filter, Income.user_id.in_(user_ids))

        gross_income = (
            db.session.query(db.func.sum(Income.amount)).filter(income_filter).scalar()
            or 0.0
        )

        # Get debt payments (mortgage + other debt payments)
        debt_filter = and_(
            Expense.is_debt_payment == True,  # noqa: E712
            Expense.created_at.between(start_date, end_date),
        )
        if user_ids is not None:
            debt_filter = and_(debt_filter, Expense.user_id.in_(user_ids))

        debt_payments = (
            db.session.query(db.func.sum(Expense.amount)).filter(debt_filter).scalar()
            or 0.0
        )
        dsr = (debt_payments / gross_income) * 100 if gross_income > 0 else 0
        if dsr == 0:
            risk = "No Debt"
        elif dsr <= 30:
            risk = "Low Risk"
        elif dsr <= 40:
            risk = "Moderate Risk"
        else:
            risk = "High Risk"

        return {
            "debt_service_ratio": round(dsr, 2),
            "debt_payments": debt_payments,
            "gross_income": gross_income,
            "risk_level": risk,
        }

    def calculate_lifestyle_cost(user_id: int, frequency: str = "Monthly") -> dict:
        user_ids = Budgeting.get_target_user_id()
        start_date, end_date = Budgeting_formula.time_duration(frequency)

        essential_filter = and_(
            Expense.is_essential == True,  # noqa: E712
            Expense.created_at.between(start_date, end_date),
        )
        total_filter = Expense.created_at.between(start_date, end_date)

        if user_ids is not None:
            essential_filter = and_(essential_filter, Expense.user_id.in_(user_ids))
            total_filter = and_(total_filter, Expense.user_id.in_(user_ids))

        essential = (
            db.session.query(db.func.sum(Expense.amount))
            .filter(essential_filter)
            .scalar()
            or 0.0
        )

        total = (
            db.session.query(db.func.sum(Expense.amount)).filter(total_filter).scalar()
            or 0.0
        )

        lifestyle_cost = total - essential
        return {
            "lifestyle_cost": lifestyle_cost,
            "essential_cost": essential,
            "percentage_of_income": (lifestyle_cost / (total + 1e-6)) * 100,
        }


# Public API functions
def get_surplus(frequency, view_mode):
    return Budgeting.get_finances(frequency=frequency, view_mode=view_mode)


def add_expense_fun(data: ExpenseRequest):
    return Budgeting.add_expense(data=data)


def add_income_fun(data: IncomeRequest):
    return Budgeting.add_income(data=data)


def update_expense_fun(expense_id: int, data: ExpenseUpdate):
    return Budgeting.update_expense(expense_id, data)


def update_income_fun(income_id: int, data: IncomeUpdate):
    return Budgeting.update_income(income_id, data)


def list_income_fun(frequency):
    return Budgeting.list_income(frequency=frequency)


def list_expenses_fun(frequency, is_essential):
    return Budgeting.list_expense(frequency=frequency, is_essential=is_essential)


def delete_expense_fun(expense_id: int):
    return Budgeting.delete_expense(expense_id)


def delete_income_fun(income_id: int):
    return Budgeting.delete_income(income_id)


def integrate_bank_details():
    return Budgeting.integrate_bank_details()
