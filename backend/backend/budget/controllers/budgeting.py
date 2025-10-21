from flask import g, current_app
from datetime import datetime
from sqlalchemy import and_
from ..schema.budgeting import (
    ExpenseRequest,
    IncomeRequest,
    ExpenseResponse,
    ExpenseUpdate,
    IncomeResponse,
    IncomeUpdate,
)
from ..models.expense import Expense
from ..models.income import Income
from backend.portfolio.models import Property
from ..models.basiq_user import BasiqUser
from ...user.models.group import Groups
from backend.extensions import db
from backend.utilities.exceptions import CustomException
from ..services.basiq_intgration import BasiqIntegration
from ..services.budgeting_ai import AIAnalysis


class Budgeting:
    @staticmethod
    def get_user_id_for_query():
        if (
            hasattr(g, "tenant")
            and g.group.group != Groups.ADMIN
            and g.group.group != Groups.PARTNER
        ):
            return g.tenant.user_id
        return g.user.id

    @staticmethod
    def integrate_bank_details():
        app_user_id = Budgeting.get_user_id_for_query()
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
        else:
            # New user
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

        return {"basiq_user_id": user_id, "auth_link": auth_link.get("links")["public"]}

    @staticmethod
    def _get_financial_data(user_id, frequency):
        """Helper method to get financial data for a user."""
        start_date, end_date = Budgeting_formula.time_duration(frequency)
        buffer_months = 1 if frequency == "Monthly" else 3
        income = (
            db.session.query(db.func.sum(Income.amount))
            .filter(
                Income.user_id == user_id,
                Income.created_at.between(start_date, end_date),
            )
            .scalar()
            or 0.0
        )
        expense_data = (
            db.session.query(
                db.func.sum(Expense.amount).label("total"),
                db.func.sum(
                    db.case((Expense.is_essential == True, Expense.amount), else_=0)  # noqa: E712
                ).label("essential"),
            )
            .filter(
                Expense.user_id == user_id,
                Expense.created_at.between(start_date, end_date),
            )
            .first()
        )

        total_expense = expense_data.total or 0.0
        essential_expenses = expense_data.essential or 0.0

        # Get non-essential breakdown
        non_essential = (
            db.session.query(Expense.name, Expense.amount, Expense.category)
            .filter(
                Expense.user_id == user_id,
                Expense.is_essential == False,  # noqa: E712
                Expense.created_at.between(start_date, end_date),
            )
            .all()
        )
        expense_breakdown = [
            {"name": e.name, "amount": float(e.amount), "category": e.category}
            for e in non_essential
        ]

        # Calculate monthly essential expenses
        monthly_essential = (
            essential_expenses / end_date.month
            if frequency == "Yearly"
            else essential_expenses
        )

        emergency_buffer = monthly_essential * buffer_months
        surplus = income - total_expense
        available_investable = max((surplus - emergency_buffer) * 0.7, 0)

        return {
            "income": income,
            "total_expense": total_expense,
            "essential_expenses": essential_expenses,
            "expense_breakdown": expense_breakdown,
            "monthly_essential": monthly_essential,
            "emergency_buffer": emergency_buffer,
            "surplus": surplus,
            "available_investable": available_investable,
        }

    @staticmethod
    def _get_ai_analysis(financial_data):
        ai = AIAnalysis()
        return ai.get_ai_analysis(
            income=financial_data["income"],
            expenses=financial_data["total_expense"],
            surplus=financial_data["surplus"],
            emergency_buffer=financial_data["emergency_buffer"],
            available_investable=financial_data["available_investable"],
            expense_breakdown=financial_data["expense_breakdown"],
        )

    @staticmethod
    def calculate_surplus(frequency, user_id=None):
        """Calculate financial surplus for a user."""
        if not user_id:
            user_id = Budgeting.get_user_id_for_query()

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
        """Calculate combined surplus for multiple members."""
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
        """Get finances for individual or family view."""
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
        """Helper to get property ID from name."""
        if not property_name:
            return None

        property = Property.query.filter_by(name=property_name, user_id=user_id).first()
        if not property:
            raise CustomException("Property not found or access denied", 404)
        return property.id

    @staticmethod
    def add_expense(data):
        user_id = Budgeting.get_user_id_for_query()
        property_id = Budgeting._get_property_id(user_id, data.property)

        expense = Expense(
            user_id=user_id,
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
            },
        }

    @staticmethod
    def add_income(data):
        user_id = Budgeting.get_user_id_for_query()
        property_id = Budgeting._get_property_id(user_id, data.property)

        income = Income(
            user_id=user_id,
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
    def update_expense(expense_id: int, data: ExpenseUpdate) -> ExpenseResponse:
        try:
            user_id = Budgeting.get_user_id_for_query()
            expense = Expense.query.filter_by(id=expense_id, user_id=user_id).first()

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
            return ExpenseResponse.model_validate(expense).model_dump()

        except Exception as e:
            db.session.rollback()
            raise CustomException(f"Failed to update expense: {str(e)}", 500)

    @staticmethod
    def update_income(income_id: int, data: IncomeUpdate) -> IncomeResponse:
        try:
            user_id = Budgeting.get_user_id_for_query()
            income = Income.query.filter_by(id=income_id, user_id=user_id).first()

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
            return IncomeResponse.model_validate(income).model_dump()

        except Exception as e:
            db.session.rollback()
            raise CustomException(f"Failed to update income: {str(e)}", 500)

    @staticmethod
    def list_income(frequency):
        user_id = Budgeting.get_user_id_for_query()
        start_date, end_date = Budgeting_formula.time_duration(frequency)

        incomes = Income.query.filter(
            and_(
                Income.user_id == user_id,
                Income.frequency == frequency,
                Income.created_at >= start_date,
                Income.created_at <= end_date,
            )
        ).all()

        return {
            "incomes": [IncomeResponse.model_validate(i).model_dump() for i in incomes],
            "total_incomes": len(incomes),
            "date_range": {
                "start": start_date.isoformat(),
                "end": end_date.isoformat(),
            },
        }

    @staticmethod
    def list_expense(frequency, is_essential):
        user_id = Budgeting.get_user_id_for_query()
        start_date, end_date = Budgeting_formula.time_duration(frequency)

        expenses = Expense.query.filter(
            and_(
                Expense.user_id == user_id,
                Expense.frequency == frequency,
                Expense.is_essential == is_essential,
                Expense.created_at >= start_date,
                Expense.created_at <= end_date,
            )
        ).all()

        return {
            "expenses": [
                ExpenseResponse.model_validate(e).model_dump() for e in expenses
            ],
            "total_expenses": len(expenses),
            "date_range": {
                "start": start_date.isoformat(),
                "end": end_date.isoformat(),
            },
        }

    @staticmethod
    def delete_expense(expense_id: int):
        try:
            user_id = Budgeting.get_user_id_for_query()
            expense = Expense.query.filter_by(id=expense_id, user_id=user_id).first()

            if not expense:
                raise CustomException("Expense not found or access denied", 404)

            db.session.delete(expense)
            db.session.commit()
            return {"detail": "Expense deleted successfully"}

        except Exception as e:
            db.session.rollback()
            raise CustomException(f"Failed to delete expense: {str(e)}", 500)

    @staticmethod
    def delete_income(income_id: int):
        try:
            user_id = Budgeting.get_user_id_for_query()
            income = Income.query.filter_by(id=income_id, user_id=user_id).first()

            if not income:
                raise CustomException("Income not found or access denied", 404)

            db.session.delete(income)
            db.session.commit()
            return {"detail": "Income deleted successfully"}

        except Exception as e:
            db.session.rollback()
            raise CustomException(f"Failed to delete income: {str(e)}", 500)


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
        gross_income = (  # noqa: E712
            db.session.query(db.func.sum(Income.amount))
            .filter(
                Income.user_id == user_id,
                Income.created_at.between(Budgeting_formula.time_duration(frequency)),
            )
            .scalar()
            or 0.0
        )

        # Get debt payments (mortgage + other debt payments)
        debt_payments = (
            db.session.query(db.func.sum(Expense.amount))
            .filter(
                Expense.user_id == user_id,
                Expense.is_debt_payment == True,  # noqa: E712
                Expense.created_at.between(Budgeting_formula.time_duration(frequency)),
            )
            .scalar()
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
        essential = (
            db.session.query(db.func.sum(Expense.amount))
            .filter(
                Expense.user_id == user_id,
                Expense.is_essential == True,  # noqa: E712
                Expense.created_at.between(Budgeting_formula.time_duration(frequency)),
            )
            .scalar()
            or 0.0
        )

        total = (
            db.session.query(db.func.sum(Expense.amount))
            .filter(
                Expense.user_id == user_id,
                Expense.created_at.between(Budgeting_formula.time_duration(frequency)),
            )
            .scalar()
            or 0.0
        )

        lifestyle_cost = total - essential
        return {
            "lifestyle_cost": lifestyle_cost,
            "essential_cost": essential,
            "percentage_of_income": (lifestyle_cost / (total + 1e-6))
            * 100,  # Avoid division by zero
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
