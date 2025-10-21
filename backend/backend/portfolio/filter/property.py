from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
from sqlalchemy import Select
from sqlalchemy import select
from ..models import Property, PropertyType, RentalStatus


class FilterParams(BaseModel):
    # Property Details filters
    id: Optional[str] = Field(default=None)
    address: Optional[str] = Field(default=None)
    property_type: List[PropertyType] | None = Field(default=None)
    owner_name: Optional[str] = Field(default=None)
    owner_id: Optional[str] = Field(default=None)
    beds: Optional[int] = Field(default=None)
    baths: Optional[int] = Field(default=None)
    cars: Optional[int] = Field(default=None)
    year_built: Optional[int] = Field(default=None)
    land_size: Optional[float] = Field(default=None)

    # Financial filters
    purchase_price: Optional[float] = Field(default=None)
    current_value: Optional[float] = Field(default=None)
    loan_amount: Optional[float] = Field(default=None)
    interest_rate: Optional[float] = Field(default=None)

    # Rental filters
    weekly_rent: Optional[float] = Field(default=None)
    rental_status: List[RentalStatus] | None = Field(default=None)
    lease_start_date: Optional[datetime] = Field(default=None)
    lease_end_date: Optional[datetime] = Field(default=None)

    # Soft delete filter
    is_delete: bool = Field(default=False)


def filter_by_params(statement: Select, filter_params: FilterParams) -> Select:
    if not filter_params.is_delete:
        statement = statement.where(Property.is_delete == False)  # noqa: E712

    if filter_params.id:
        statement = statement.where(Property.id == filter_params.id)

    if filter_params.owner_id:
        statement = statement.where(Property.owner_id == filter_params.owner_id)

    if filter_params.address:
        statement = statement.where(
            Property.address.ilike(f"%{filter_params.address}%")
        )

    if filter_params.property_type:
        statement = statement.where(
            Property.property_type.in_(filter_params.property_type)
        )

    if filter_params.beds:
        statement = statement.where(Property.beds == filter_params.beds)

    if filter_params.baths:
        statement = statement.where(Property.baths == filter_params.baths)

    if filter_params.cars:
        statement = statement.where(Property.cars == filter_params.cars)

    if filter_params.year_built:
        statement = statement.where(Property.year_built >= filter_params.year_built)

    if filter_params.land_size:
        statement = statement.where(Property.land_size >= filter_params.land_size)

    if filter_params.purchase_price:
        statement = statement.where(
            Property.purchase_price >= filter_params.purchase_price
        )

    if filter_params.current_value:
        statement = statement.where(
            Property.current_value >= filter_params.current_value
        )

    if filter_params.loan_amount:
        statement = statement.where(Property.loan_amount >= filter_params.loan_amount)

    if filter_params.interest_rate:
        statement = statement.where(
            Property.interest_rate >= filter_params.interest_rate
        )

    # Rental filters
    if filter_params.weekly_rent:
        statement = statement.where(
            Property.weekly_rent >= filter_params.weekly_rent_min
        )

    if filter_params.rental_status:
        statement = statement.where(
            Property.rental_status.in_(filter_params.rental_status)
        )

    if filter_params.lease_start_date:
        statement = statement.where(
            Property.lease_start_date >= filter_params.lease_start_date
        )

    if filter_params.lease_end_date:
        statement = statement.where(
            Property.lease_end_date <= filter_params.lease_end_date
        )

    return statement


def get_properties(filter_params: FilterParams) -> Select:
    statement = select(Property)
    statement = filter_by_params(statement, filter_params)
    return statement
