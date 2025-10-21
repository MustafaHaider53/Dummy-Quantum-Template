from pydantic import BaseModel, Field, validator, EmailStr
from typing import Optional
from datetime import date


class PropertyBase(BaseModel):
    id: Optional[int] = None
    address: str

    class Config:
        from_attributes = True


class ExpenseRequest(BaseModel):
    name: str
    amount: float
    category: str
    is_recurring: bool = False
    is_essential: bool = False
    is_debt_payment: bool = False
    frequency: str
    property: Optional[str] = None

    @validator("frequency")
    def validate_frequency(cls, v):
        valid_frequencies = ["Monthly", "Yearly"]
        if v not in valid_frequencies:
            raise ValueError(f"Frequency must be one of {valid_frequencies}")
        return v

    class Config:
        use_enum_values = True
        json_encoders = {date: lambda v: v.isoformat()}


class IncomeRequest(BaseModel):
    name: str = Field(...)
    amount: float = Field(..., gt=0)
    category: str
    frequency: str
    is_recurring: bool = True
    property: Optional[str] = None

    @validator("frequency")
    def validate_frequency(cls, v):
        valid_frequencies = ["Monthly", "Yearly"]
        if v not in valid_frequencies:
            raise ValueError(f"Frequency must be one of {valid_frequencies}")
        return v

    class Config:
        use_enum_values = True
        json_encoders = {date: lambda v: v.isoformat()}


class ExpenseUpdate(BaseModel):
    name: Optional[str] = None
    amount: Optional[float] = Field(None, gt=0)
    category: Optional[str] = None
    is_recurring: Optional[bool] = None
    is_essential: Optional[bool] = None
    is_debt_payment: Optional[bool] = False
    frequency: Optional[str] = None
    property: Optional[str] = None


class IncomeUpdate(BaseModel):
    name: Optional[str] = None
    amount: Optional[float] = Field(None, gt=0)
    category: Optional[str] = None
    is_recurring: Optional[bool] = None
    frequency: Optional[str] = None
    property: Optional[str] = None


class IncomeResponse(BaseModel):
    id: str
    user_id: str
    name: str
    amount: float
    category: str
    is_recurring: bool
    frequency: str
    property: Optional[str] = None
    created_by_user_name: Optional[str] = None
    created_by_user_name: Optional[str] = None

    class Config:
        from_attributes = True


class ExpenseResponse(BaseModel):
    id: str
    user_id: str
    name: str
    amount: float
    category: str
    is_recurring: bool
    is_essential: bool
    is_debt_payment: bool
    frequency: str
    property: Optional[str] = None
    created_by_user_name: Optional[str] = None
    created_by_user_name: Optional[str] = None

    class Config:
        from_attributes = True


class HouseholdCreateRequest(BaseModel):
    name: str


class HouseholdMemberRequest(BaseModel):
    email: EmailStr
