from backend.utilities.exceptions import CustomException
from backend.budget.controllers.budgeting import Budgeting, Budgeting_formula
from backend.extensions import db
from backend.portfolio.models import Property
from backend.portfolio.filter.property import get_properties, FilterParams as PropertyFilterParams
from typing import List, Dict, Any
from datetime import datetime
from decimal import Decimal
from ..schema.dashboard import PortfolioOverviewResponse, DashboardSummaryResponse

class DashboardController:
    
    @staticmethod
    def get_monthly_cashflow() -> Dict[str, Any]:
        financial_data = Budgeting.calculate_surplus("Monthly")
        
        return {
            "total_income": financial_data["total_income"],
            "total_expense": financial_data["total_expense"],
            "net_cashflow": financial_data["surplus"],
            "available_investable": financial_data["available_investable"],
        }
    
    @staticmethod
    def get_portfolio_overview() -> Dict[str, Any]:
        user_id = Budgeting.get_target_user_id()  # Tenant-based user ID
        properties = db.session.scalars(
            get_properties(PropertyFilterParams(owner_id=user_id))
        ).all()
        
        total_portfolio_value = 0.0
        total_loan_amount = 0.0
        total_rental_income = 0.0
        total_property_expenses = 0.0
        
        for property in properties:
            current_value = float(property.current_value or property.purchase_price or 0)
            loan_amount = float(property.loan_amount or 0)
            weekly_rent = float(property.weekly_rent or 0)
            management_fee = float(property.property_management or 0)
            
            total_portfolio_value += current_value
            total_loan_amount += loan_amount
            total_rental_income += weekly_rent * 52
            total_property_expenses += management_fee
        
        net_equity = total_portfolio_value - total_loan_amount
        cashflow_data = DashboardController.get_monthly_cashflow()
        property_cashflow = (total_rental_income - total_property_expenses) / 12
        
        return {
            "total_portfolio_value": round(total_portfolio_value, 2),
            "net_equity": round(net_equity, 2),
            "total_monthly_cashflow": cashflow_data["net_cashflow"],
        }

    @staticmethod
    def get_dashboard_data() -> Dict[str, Any]:
        portfolio_data = DashboardController.get_portfolio_overview()
        cashflow_data = DashboardController.get_monthly_cashflow()
        
        return {
            "portfolio": portfolio_data,
            "cashflow": cashflow_data
        }