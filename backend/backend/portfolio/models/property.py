from backend.user.models.common import PkModel
from backend.extensions import db
from sqlalchemy import (
    Column,
    String,
    Enum as SqlEnum,
    Integer,
    Float,
    Date,
    Boolean,
    ForeignKey,
)
from sqlalchemy.orm import relationship
from enum import Enum


class PropertyType(Enum):
    RESIDENTIAL = "RESIDENTIAL"
    COMMERCIAL = "COMMERCIAL"


class RentalStatus(Enum):
    PAID = "PAID"
    UNPAID = "UNPAID"
    PAST_DUE = "PAST_DUE"


class Property(PkModel):
    __tablename__ = "properties"

    owner_id = Column(db.String(255), ForeignKey("users.id"), nullable=False)
    # Property Details
    address = Column(String(255), nullable=False)
    property_type = Column(
        SqlEnum(PropertyType, create_type=True, name="propertytype"), nullable=False
    )
    beds = Column(Integer, nullable=True)
    baths = Column(Integer, nullable=True)
    cars = Column(Integer, nullable=True)
    year_built = Column(Integer)
    land_size = Column(Float)
    annual_growth = Column(Float, nullable=True)
    vacancy_rate = Column(Float,nullable=True)

    # renovation * uplift
    renovation_budget = Column(Float,nullable=True)
    uplift = Column(Float,nullable=True)
    yield_adjustment = Column(Float,nullable=True)
    capital_growth_stretch = Column(Float,nullable=True)

    # financial Details
    purchase_price = Column(Float)
    current_value = Column(Float)
    deposit_amount = Column(Float, nullable=True)
    loan_amount = Column(Float, nullable=True)
    interest_rate = Column(Float, nullable=True)
    loan_term = Column(Integer, nullable=True)
    stamp_duty = Column(Float,nullable=True)

    # Rental
    weekly_rent = Column(Float, nullable=True)
    rental_status = Column(SqlEnum(RentalStatus, create_type=True, name="rentalstatus"), default=RentalStatus.UNPAID)
    lease_start_date = Column(Date, nullable=True)
    lease_end_date = Column(Date, nullable=True)

    # Expense cost Annually
    council_rate = Column(Float, nullable=True)
    water_rate = Column(Float, nullable=True)
    insurance_rate = Column(Float, nullable=True)
    property_management = Column(Float, nullable=True)
    maintenance_reserve = Column(Float, nullable=True)
    strata_fee = Column(Float, nullable=True)

    # Soft delete
    is_delete = Column(Boolean, default=False)

    # Relationship to User
    owner = relationship("User", back_populates="properties")
    incomes = db.relationship("Income", back_populates="property")
    expenses = db.relationship("Expense", back_populates="property")
