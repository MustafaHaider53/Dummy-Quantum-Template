# scenario/filter.py
from pydantic import BaseModel, Field
from typing import Optional
from sqlalchemy import Select, select
from ..models.scenario import Scenario, ScenarioAssumption


class FilterParams(BaseModel):
    # Scenario filters
    id: Optional[str] = Field(default=None)
    name: Optional[str] = Field(default=None)
    user_id: Optional[str] = Field(default=None)

    # Assumption filters
    growth_rate_min: Optional[float] = Field(default=None)
    growth_rate_max: Optional[float] = Field(default=None)
    interest_rate_min: Optional[float] = Field(default=None)
    interest_rate_max: Optional[float] = Field(default=None)
    borrowing_capacity_min: Optional[float] = Field(default=None)
    borrowing_capacity_max: Optional[float] = Field(default=None)
    rental_yield_min: Optional[float] = Field(default=None)
    rental_yield_max: Optional[float] = Field(default=None)


def filter_by_params(statement: Select, filter_params: FilterParams) -> Select:
    if filter_params.id:
        statement = statement.where(Scenario.id == filter_params.id)

    if filter_params.name:
        statement = statement.where(Scenario.name.ilike(f"%{filter_params.name}%"))

    if filter_params.user_id:
        statement = statement.where(Scenario.user_id == filter_params.user_id)

    # Join with assumptions for filtering on assumption fields
    if any(
        [
            filter_params.growth_rate_min,
            filter_params.growth_rate_max,
            filter_params.interest_rate_min,
            filter_params.interest_rate_max,
            filter_params.borrowing_capacity_min,
            filter_params.borrowing_capacity_max,
            filter_params.rental_yield_min,
            filter_params.rental_yield_max,
        ]
    ):
        statement = statement.join(ScenarioAssumption)

    # Assumption filters
    if filter_params.growth_rate_min:
        statement = statement.where(
            ScenarioAssumption.growth_rate >= filter_params.growth_rate_min
        )

    if filter_params.growth_rate_max:
        statement = statement.where(
            ScenarioAssumption.growth_rate <= filter_params.growth_rate_max
        )

    if filter_params.interest_rate_min:
        statement = statement.where(
            ScenarioAssumption.interest_rate >= filter_params.interest_rate_min
        )

    if filter_params.interest_rate_max:
        statement = statement.where(
            ScenarioAssumption.interest_rate <= filter_params.interest_rate_max
        )

    if filter_params.borrowing_capacity_min:
        statement = statement.where(
            ScenarioAssumption.borrowing_capacity
            >= filter_params.borrowing_capacity_min
        )

    if filter_params.borrowing_capacity_max:
        statement = statement.where(
            ScenarioAssumption.borrowing_capacity
            <= filter_params.borrowing_capacity_max
        )

    if filter_params.rental_yield_min:
        statement = statement.where(
            ScenarioAssumption.rental_yield >= filter_params.rental_yield_min
        )

    if filter_params.rental_yield_max:
        statement = statement.where(
            ScenarioAssumption.rental_yield <= filter_params.rental_yield_max
        )

    return statement


def get_scenarios(filter_params: FilterParams) -> Select:
    statement = select(Scenario)
    statement = filter_by_params(statement, filter_params)
    return statement


# Additional filter for scenarios with specific properties
class ScenarioPropertyFilterParams(FilterParams):
    property_id: Optional[str] = Field(default=None)
    has_properties: Optional[bool] = Field(default=None)


def filter_scenarios_by_property(
    statement: Select, filter_params: ScenarioPropertyFilterParams
) -> Select:
    statement = filter_by_params(statement, filter_params)

    if filter_params.property_id:
        statement = statement.where(
            Scenario.properties.any(id=filter_params.property_id)
        )

    if filter_params.has_properties is not None:
        if filter_params.has_properties:
            statement = statement.where(Scenario.properties.any())
        else:
            statement = statement.where(~Scenario.properties.any())

    return statement


def get_scenarios_with_property_filter(
    filter_params: ScenarioPropertyFilterParams,
) -> Select:
    statement = select(Scenario)
    statement = filter_scenarios_by_property(statement, filter_params)
    return statement
