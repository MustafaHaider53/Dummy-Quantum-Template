from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class PortfolioOverviewResponse(BaseModel):
    total_portfolio_value: float = Field(..., description="Total value of all properties")
    net_equity: float = Field(..., description="Net equity (portfolio value - loans)")
    property_cashflow_monthly: float = Field(..., description="Monthly cashflow from properties")
    total_monthly_cashflow: float = Field(..., description="Total monthly cashflow from all sources")
    
    class Config:
        json_encoders = {
            float: lambda v: round(v, 2)
        }

class DashboardSummaryResponse(BaseModel):
    portfolio: PortfolioOverviewResponse