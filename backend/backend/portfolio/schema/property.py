from pydantic import BaseModel
from enum import Enum
from datetime import date
from typing import Optional


class PropertyType(str, Enum):
    RESIDENTIAL = "RESIDENTIAL"
    COMMERCIAL = "COMMERCIAL"


class RentalStatus(str, Enum):
    PAID = "PAID"
    UNPAID = "UNPAID"
    PAST_DUE = "PAST_DUE"


class PropertyBase(BaseModel):
    address: Optional[str] = None
    property_type: Optional[PropertyType] = None
    beds: Optional[int] = None
    baths: Optional[int] = None
    cars: Optional[int] = None
    year_built: Optional[int] = None
    land_size: Optional[float] = None
    annual_growth: Optional[float] = None
    vacancy_rate: Optional[float] = None

    # renovation * uplift
    renovation_budget: Optional[float] = None
    uplift: Optional[float] = None
    yield_adjustment: Optional[float] = None
    capital_growth_stretch: Optional[float] = None

    # financial Details
    purchase_price: Optional[float] = None
    current_value: Optional[float] = None
    deposit_amount: Optional[float] = None
    loan_amount: Optional[float] = None
    interest_rate: Optional[float] = None
    loan_term: Optional[int] = None
    stamp_duty: Optional[float] = None

    # Rental
    weekly_rent: Optional[float] = None
    rental_status: Optional[RentalStatus] = None
    lease_start_date: Optional[date] = None
    lease_end_date: Optional[date] = None

    # Expense cost Annually
    council_rate: Optional[float] = None
    water_rate: Optional[float] = None
    insurance_rate: Optional[float] = None
    property_management: Optional[float] = None
    maintenance_reserve: Optional[float] = None
    strata_fee: Optional[float] = None

    class Config:
        orm_mode = True
        use_enum_values = True


class PropertyCreate(PropertyBase):
    # Override required fields
    address: str
    property_type: PropertyType
    year_built: int
    land_size: float
    annual_growth: float
    vacancy_rate: float
    weekly_rent: float
    rental_status: RentalStatus
    lease_start_date: date
    lease_end_date: date
    purchase_price: float
    current_value: float
    stamp_duty: float

    class Config:
        orm_mode = True
        use_enum_values = True


class PropertyUpdate(PropertyBase):
    """Schema for updating a property"""

    pass


class PropertyInDB(PropertyBase):
    id: str
    is_delete: bool = False

    class Config:
        from_attributes = True


class PropertyResponse(PropertyInDB):
    pass


class PropertyList(BaseModel):
    id: str
    address: str
    property_type: PropertyType
    current_value: Optional[float] = None
    weekly_rent: Optional[float] = None
    rental_status: Optional[RentalStatus] = None

    class Config:
        orm_mode = True
        use_enum_values = True


class PropertyWithInvestmentResponse(PropertyResponse):
    loan_amount: float
    total_equity: float
    borrowable_equity_80_lvr: float
    growth_since_purchase: float
    compound_growth_rate_pa: float
    rental_income: float
    income_pa: float
    expense_pa: float
    rental_yield: float
    cashflow_pa: float
    yield_on_loan_amount: float
    yield_on_purchase_price: float
