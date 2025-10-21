from flask import g, current_app
from datetime import datetime, timedelta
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
from ..models.property import Property
from ..models.basiq_user import BasiqUser
from user.models.group import Groups
from backend.extensions import db
from backend.utilities.exceptions import CustomException
from ..services.basiq_intgration import BasiqIntegration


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
    def calculate_surplus(frequency, user_id=None):
        if not user_id:
            user_id = Budgeting.get_user_id_for_query()
        end_date = datetime.utcnow()
        start_date = (
            datetime.utcnow() - timedelta(days=30)
            if frequency == "Monthly"
            else end_date - timedelta(days=365)
        )

        income = (
            db.session.query(db.func.sum(Income.amount))
            .filter(
                Income.user_id == user_id,
                Income.created_at >= start_date,
                Income.created_at <= end_date,
            )
            .scalar()
            or 0.0
        )

        expense = (
            db.session.query(db.func.sum(Expense.amount))
            .filter(
                Expense.user_id == user_id,
                Expense.created_at >= start_date,
                Expense.created_at <= end_date,
            )
            .scalar()
            or 0.0
        )

        surplus = income - expense
        ## Let me explain it, her is two use cases:
        # 1. Low Expenses, High Income: for exmaple, income 2Lac and expense only 5k, 5% income is more appropriate because expenses are too low.
        # 2. expenses are high — so you need to save more to survive a month. for expense:18K and inocme just 20K
        emergency_buffer = max(expense * 1, income * 0.05)
        available_investable = max((surplus - emergency_buffer) * 0.7, 0)

        return {
            "total_income": income,
            "total_expense": expense,
            "surplus": surplus,
            "available_investable": available_investable,
        }
    
    staticmethod
    def calculate_combined_surplus(members: list, frequency: str):
        """Calculate combined finances for household"""
        combined = {
            "total_income": 0.0,
            "total_expense": 0.0,
            "members": []
        }

        for member in members:
            member_data = Budgeting.calculate_surplus(frequency, member.id,)
            combined["total_income"] += member_data["total_income"]
            combined["total_expense"] += member_data["total_expense"]
            
            combined["members"].append({
                "user_id": member.id,
                "name": member.full_name,
                **member_data
            })

        combined["surplus"] = combined["total_income"] - combined["total_expense"]
        combined["available_investable"] = max(
            (combined["surplus"] - (combined["total_expense"] * 1)) * 0.7, 
            0
        )
        return combined

    @staticmethod
    def get_finances(frequency: str, view_mode: str):
        """Unified method for both individual and family views"""
        if view_mode == "family":
            if not g.user.household:
                raise CustomException("No household found for family view", 400)
            
            result = Budgeting.calculate_combined_surplus(
                g.user.household.members, 
                frequency
            )
            result["view_mode"] = "family"
            result["is_household"] = True
            return result
        else:
            result = Budgeting.calculate_surplus(frequency)
            result["view_mode"] = "individual"
            result["is_household"] = False
            return result


    @staticmethod
    def add_expense(data):
        try:
            user_id = Budgeting.get_user_id_for_query()
            property_id = None
            if data.property:
                property = Property.query.filter_by(
                    name=data.property, user_id=user_id
                ).first()
                if not property:
                    raise CustomException("Property not found or access denied", 404)
                property_id = property.id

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
        except Exception as e:
            db.session.rollback()
            return e

    @staticmethod
    def add_income(data):
        user_id = Budgeting.get_user_id_for_query()
        property_id = None
        if data.property:
            property = Property.query.filter_by(
                name=data.property, user_id=user_id
            ).first()
            if not property:
                raise CustomException("Property not found or access denied", 404)
            property_id = property.id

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
    def _partial_update(model_instance, update_data, relationship_fields: dict = None):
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

    from datetime import datetime, timedelta

    @staticmethod
    def list_income(frequency):
        user_id = Budgeting.get_user_id_for_query()
        end_date = datetime.utcnow()
        if frequency == "Monthly":
            start_date = end_date - timedelta(days=30)
        else:
            start_date = end_date - timedelta(days=365)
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
    def list_expense(frequency):
        user_id = Budgeting.get_user_id_for_query()
        end_date = datetime.utcnow()
        if frequency == "Monthly":
            start_date = end_date - timedelta(days=30)
        else:
            start_date = end_date - timedelta(days=365)

        # Query expenses with date filtering
        expenses = Expense.query.filter(
            and_(
                Expense.user_id == user_id,
                Expense.frequency == frequency,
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


def list_expenses_fun(frequency):
    return Budgeting.list_expense(frequency=frequency)


def delete_expense_fun(expense_id: int):
    return Budgeting.delete_expense(expense_id)


def delete_income_fun(income_id: int):
    return Budgeting.delete_income(income_id)


def integrate_bank_details():
    return Budgeting.integrate_bank_details()
