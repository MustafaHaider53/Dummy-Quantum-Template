from backend.budget.controllers.budgeting import Budgeting
from backend.utilities.exceptions import CustomException
from ..filter.property import get_properties, FilterParams as PropertyFilterParams
from ..schema.property import (
    PropertyCreate,
    PropertyResponse,
    PropertyUpdate,
    PropertyWithInvestmentResponse,
)
from backend.extensions import db
from ..models import Property
from uuid import UUID
from datetime import datetime
from typing import List, Dict, Any
from decimal import Decimal, ROUND_HALF_UP


class PropertyController:
    @staticmethod
    def _safe_divide(numerator: float, denominator: float, default: float = 0.0) -> float:
        """Safe division with zero denominator handling"""
        return numerator / denominator if denominator else default

    @staticmethod
    def _calculate_percentage_change(old_value: float, new_value: float) -> float:
        """Calculate percentage change safely"""
        if not old_value:
            return 0.0
        return ((new_value - old_value) / old_value) * 100

    @staticmethod
    def _calculate_compound_growth(current_value: float, purchase_value: float, years: int) -> float:
        """Calculate compound annual growth rate"""
        if not purchase_value or not years:
            return 0.0
        return (current_value / purchase_value) ** (1 / years) - 1

    @staticmethod
    def calculate_property_investment(property: Property) -> Dict[str, Any]:
        """Calculate investment metrics for a property"""
        # Extract values with defaults
        purchase_price = float(property.purchase_price or 0)
        current_price = float(property.current_value or purchase_price)
        current_loan = float(property.loan_amount or 0)
        weekly_rent = float(property.weekly_rent or 0)
        interest_rate = float(property.interest_rate or 0)
        management_fee = float(property.property_management or 0)
        
        # Pre-calculate common values
        annual_rent = weekly_rent * 52
        annual_interest = current_loan * interest_rate
        net_income = annual_rent - management_fee
        
        # Calculate all metrics
        results = {
            "loan_amount": current_loan,
            "total_equity": current_price - current_loan,
            "borrowable_equity_80_lvr": max(0, (current_price * 0.8) - current_loan),
            "growth_since_purchase": PropertyController._calculate_percentage_change(purchase_price, current_price),
            "rental_income": annual_rent,
            "income_pa": net_income,
            "expense_pa": management_fee,
            "rental_yield": PropertyController._safe_divide(annual_rent, purchase_price) * 100,
            "cashflow_pa": net_income - annual_interest,
            "yield_on_loan_amount": PropertyController._safe_divide(annual_rent, current_loan) * 100,
            "yield_on_purchase_price": PropertyController._safe_divide(annual_rent, purchase_price) * 100,
        }

        # Compound growth rate (using year_built as purchase year if available)
        if property.year_built:
            years_held = datetime.now().year - property.year_built
            compound_growth = PropertyController._calculate_compound_growth(
                current_price, purchase_price, years_held
            )
            results["compound_growth_rate_pa"] = compound_growth * 100

        # Round numeric values
        for key, value in results.items():
            if isinstance(value, float):
                results[key] = round(value, 2)

        return results

    @staticmethod
    def get_property(property_id: str) -> PropertyWithInvestmentResponse:
        """Get property with investment calculations"""
        user_id = Budgeting.get_target_user_id()
        
        property = db.session.scalar(
            get_properties(PropertyFilterParams(id=property_id, owner_id=user_id))
        )
        
        if not property:
            raise CustomException("Property not found", 404)

        investment_data = PropertyController.calculate_property_investment(property)
        property_data = PropertyResponse.from_orm(property).dict()
        
        return PropertyWithInvestmentResponse(**{**property_data, **investment_data})

    @staticmethod
    def create_property(data: PropertyCreate) -> PropertyResponse:
        user_id = Budgeting.get_target_user_id()

        existing = db.session.scalar(
            get_properties(PropertyFilterParams(address=data.address, owner_id=user_id))
        )
        if existing:
            raise CustomException("Property with this address already exists", 400)

        property_data = data.model_dump(exclude={"id", "is_delete", "created_at", "updated_at"})
        property_data["owner_id"] = user_id

        new_property = Property(**property_data)
        db.session.add(new_property)
        db.session.commit()

        return PropertyResponse.from_orm(new_property)

    @staticmethod
    def update_property(property_id: UUID, data: PropertyUpdate) -> PropertyResponse:
        user_id = Budgeting.get_target_user_id()
        
        property = db.session.scalar(
            get_properties(PropertyFilterParams(id=property_id, owner_id=user_id))
        )
        if not property:
            raise CustomException("Property not found", 404)

        update_data = data.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(property, field, value)

        db.session.commit()
        return PropertyResponse.from_orm(property)

    @staticmethod
    def delete_property(property_id: UUID):
        user_id = Budgeting.get_target_user_id()
        
        property = db.session.scalar(
            get_properties(PropertyFilterParams(id=property_id, owner_id=user_id))
        )
        if not property:
            raise CustomException("Property not found", 404)

        property.is_delete = True
        db.session.commit()

        return {"message": "Property deleted successfully"}

    @staticmethod
    def list_properties() -> List[PropertyResponse]:
        user_id = Budgeting.get_target_user_id()
        
        properties = db.session.scalars(
            get_properties(PropertyFilterParams(owner_id=user_id))
        ).all()

        return [PropertyResponse.from_orm(prop) for prop in properties]


def get_property(property_id: str) -> PropertyWithInvestmentResponse:
    return PropertyController.get_property(property_id)


def create_property(data: PropertyCreate) -> PropertyResponse:
    return PropertyController.create_property(data)


def update_property(property_id: str, data: PropertyUpdate) -> PropertyResponse:
    return PropertyController.update_property(property_id, data)

def delete_property(property_id: str) -> Dict[str, str]:
    return PropertyController.delete_property(property_id)

def list_properties() -> List[PropertyResponse]:
    return PropertyController.list_properties()