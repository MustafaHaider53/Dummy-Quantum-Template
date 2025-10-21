# schema/scenario.py
from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional, List, Dict, Any
from uuid import UUID


class ScenarioAssumptionBase(BaseModel):
    # Growth & Interest
    growth_rate: Optional[float] = Field(default=5.0)
    interest_rate: Optional[float] = Field(default=6.0)

    # Borrowing & Financing
    borrowing_capacity: Optional[float] = Field(default=600.0)
    savings_placed_offset: Optional[float] = Field(default=100.0)
    re_finance_new_purchase: Optional[float] = Field(default=100.0)

    # Economic Factors
    inflation: Optional[float] = Field(default=2.5)

    # Rental & Occupancy
    occupancy_rate: Optional[float] = Field(default=92.0)
    rental_yield: Optional[float] = Field(default=4.0)
    rental_increase_pa: Optional[float] = Field(default=5.0)

    # Acquisition & Costs
    acquisition_costs: Optional[float] = Field(default=6.0)
    pay_lmi_future_purchases: Optional[bool] = Field(default=False)
    renovation_return: Optional[float] = Field(default=200.0)
    ba_expenses: Optional[float] = Field(default=0.0)
    new_loan_amount: Optional[float] = Field(default=80.0)
    wage_growth: Optional[float] = Field(default=2.5)
    selling_costs: Optional[float] = Field(default=3.0)

    # Capital Gains Tax
    cgt_rate: Optional[float] = Field(default=45.0)
    cgt_discount: Optional[float] = Field(default=50.0)

    # Commercial Properties
    commercial_growth_rate: Optional[float] = Field(default=4.0)
    commercial_rental_yield: Optional[float] = Field(default=7.0)
    commercial_interest_rate: Optional[float] = Field(default=7.0)
    commercial_new_loan_amount: Optional[float] = Field(default=70.0)
    commercial_property_management: Optional[float] = Field(default=0.0)

    # Superannuation
    super_contribution_cap: Optional[float] = Field(default=27500.0)
    super_savings_growth_rate: Optional[float] = Field(default=5.0)
    super_interest_rate: Optional[float] = Field(default=7.0)
    super_transfer_age: Optional[float] = Field(default=67.0)
    super_cgt_rate: Optional[float] = Field(default=15.0)
    super_cgt_discount: Optional[float] = Field(default=33.0)
    super_savings_offset: Optional[float] = Field(default=100.0)

    class Config:
        orm_mode = True
        use_enum_values = True


class ScenarioAssumptionCreate(ScenarioAssumptionBase):
    # Override required fields if any become mandatory
    pass


class ScenarioAssumptionUpdate(ScenarioAssumptionBase):
    """Schema for updating scenario assumptions"""

    pass


class ScenarioAssumptionInDB(ScenarioAssumptionBase):
    id: UUID
    scenario_id: UUID
    created_at: datetime
    updated_at: datetime
    is_delete: bool = False

    class Config:
        from_attributes = True


class ScenarioAssumptionResponse(ScenarioAssumptionInDB):
    pass


class ScenarioBase(BaseModel):
    name: Optional[str] = Field(default="Base")
    properties: Optional[List[UUID]] = Field(default=[])

    class Config:
        orm_mode = True
        use_enum_values = True


class ScenarioCreate(ScenarioBase):
    # Override required fields
    name: str = Field(default="Base")
    assumption: Optional[ScenarioAssumptionCreate] = None

    class Config:
        orm_mode = True
        use_enum_values = True


class ScenarioUpdate(ScenarioBase):
    """Schema for updating a scenario"""

    name: Optional[str] = None
    assumption: Optional[ScenarioAssumptionUpdate] = None
    properties: Optional[List[UUID]] = None


class ScenarioInDB(ScenarioBase):
    id: UUID
    user_id: UUID
    created_at: datetime
    updated_at: datetime
    is_delete: bool = False

    class Config:
        from_attributes = True


class ScenarioResponse(ScenarioInDB):
    assumption: Optional[ScenarioAssumptionResponse] = None
    name: str

    class Config:
        orm_mode = True
        use_enum_values = True


class ScenarioList(BaseModel):
    id: UUID
    name: str
    created_at: datetime
    updated_at: datetime
    properties_count: Optional[int] = Field(default=0)
    has_assumption: Optional[bool] = Field(default=False)

    class Config:
        orm_mode = True
        use_enum_values = True


# Response schemas for scenario results and responses
class ScenarioResultBase(BaseModel):
    year: int
    equity_position: Optional[Dict[str, Any]] = None
    passive_income: Optional[Dict[str, Any]] = None
    borrowing_capacity: Optional[Dict[str, Any]] = None
    monthly_savings: Optional[Dict[str, Any]] = None

    class Config:
        orm_mode = True


class ScenarioResultCreate(ScenarioResultBase):
    scenario_id: UUID
    property_id: UUID


class ScenarioResultResponse(ScenarioResultBase):
    id: UUID
    scenario_id: UUID
    property_id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ScenarioResponsesBase(BaseModel):
    year: int
    equity_postion: Optional[Dict[str, Any]] = None
    passive_income: Optional[Dict[str, Any]] = None
    borrowing_capacity: Optional[Dict[str, Any]] = None
    monthly_savings: Optional[Dict[str, Any]] = None

    class Config:
        orm_mode = True


class ScenarioResponsesCreate(ScenarioResponsesBase):
    scenario_id: UUID
    property_id: UUID


class ScenarioResponsesResponse(ScenarioResponsesBase):
    id: UUID
    scenario_id: UUID
    property_id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# For bulk operations
class ScenarioBulkCreate(BaseModel):
    scenarios: List[ScenarioCreate]


class ScenarioBulkResponse(BaseModel):
    created: List[ScenarioResponse]
    errors: List[Dict[str, Any]] = Field(default=[])


# For scenario execution results
class ScenarioExecutionResult(BaseModel):
    scenario_id: UUID
    success: bool
    results: Optional[Dict[str, Any]] = None
    error_message: Optional[str] = None
    execution_time: Optional[float] = None

    class Config:
        orm_mode = True
