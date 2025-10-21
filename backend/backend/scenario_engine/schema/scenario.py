from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any


class ScenarioAssumptionBase(BaseModel):
    # Growth & Interest
    growth_rate: float = Field(default=5.0)
    interest_rate: float = Field(default=6.0)

    # Borrowing & Financing
    borrowing_capacity: float = Field(default=600.0)
    savings_placed_offset: float = Field(default=100.0)
    re_finance_new_purchase: float = Field(default=100.0)

    # Economic Factors
    inflation: float = Field(default=2.5)

    # Rental & Occupancy
    occupancy_rate: float = Field(default=92.0)
    rental_yield: float = Field(default=4.0)
    rental_increase_pa: float = Field(default=5.0)

    # Acquisition & Costs
    acquisition_costs: float = Field(default=6.0)
    pay_lmi_future_purchases: bool = Field(default=False)
    renovation_return: float = Field(default=200.0)
    ba_expenses: float = Field(default=0.0)
    new_loan_amount: float = Field(default=80.0)
    wage_growth: float = Field(default=2.5)
    selling_costs: float = Field(default=3.0)

    # Capital Gains Tax
    cgt_rate: float = Field(default=45.0)
    cgt_discount: float = Field(default=50.0)

    # Commercial Properties
    commercial_growth_rate: float = Field(default=4.0)
    commercial_rental_yield: float = Field(default=7.0)
    commercial_interest_rate: float = Field(default=7.0)
    commercial_new_loan_amount: float = Field(default=70.0)
    commercial_property_management: float = Field(default=0.0)

    # Superannuation
    super_contribution_cap: float = Field(default=27500.0)
    super_savings_growth_rate: float = Field(default=5.0)
    super_interest_rate: float = Field(default=7.0)
    super_transfer_age: float = Field(default=67.0)
    super_cgt_rate: float = Field(default=15.0)
    super_cgt_discount: float = Field(default=33.0)
    super_savings_offset: float = Field(default=100.0)

    class Config:
        from_attributes = True


class ScenarioAssumptionCreate(ScenarioAssumptionBase):
    pass


class ScenarioAssumptionResponse(ScenarioAssumptionBase):
    id: str
    scenario_id: str

    class Config:
        from_attributes = True


class ScenarioResponseBase(BaseModel):
    year: int
    property_id: str
    equity_postion: Optional[Dict[str, Any]] = None
    passive_income: Optional[Dict[str, Any]] = None
    borrowing_capacity: Optional[Dict[str, Any]] = None
    monthly_savings: Optional[Dict[str, Any]] = None


class ScenarioResponseCreate(ScenarioResponseBase):
    pass


class ScenarioEngineResponse(ScenarioResponseBase):
    id: str
    scenario_id: str

    class Config:
        from_attributes = True


class ScenarioBase(BaseModel):
    name: str = Field(default="Base")


class ScenarioCreate(ScenarioBase):
    assumption: Optional[ScenarioAssumptionCreate] = None

    class Confih:
        from_attributes = True


class ScenarioUpdate(BaseModel):
    name: Optional[str] = None
    assumption: Optional[ScenarioAssumptionCreate] = None


class ScenarioResponse(ScenarioBase):
    id: str
    user_id: str
    assumption: Optional[ScenarioAssumptionResponse] = None
    responses: List[ScenarioEngineResponse] = []

    class Config:
        from_attributes = True


class ScenarioComparisonRequest(BaseModel):
    scenario_ids: List[str]
    property_ids: Optional[List[str]] = None
    term_years: int = 30


class ScenarioComparisonResult(BaseModel):
    scenario_id: str
    scenario_name: str
    results: Dict[str, Any]
    graph_data: Dict[str, Any]


class ScenarioComparisonResponse(BaseModel):
    comparisons: List[ScenarioComparisonResult]
