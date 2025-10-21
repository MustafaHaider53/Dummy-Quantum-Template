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
    tenant_id = Column(db.String(255), ForeignKey("tenants.id"), nullable=False)
    user_id = Column(db.String(255), ForeignKey("users.id"), nullable=True)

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
    vacancy_rate = Column(Float, nullable=True)

    renovation_budget = Column(Float, nullable=True)
    uplift = Column(Float, nullable=True)
    yield_adjustment = Column(Float, nullable=True)
    capital_growth_stretch = Column(Float, nullable=True)

    purchase_price = Column(Float)
    current_value = Column(Float)
    deposit_amount = Column(Float, nullable=True)
    loan_amount = Column(Float, nullable=True)
    interest_rate = Column(Float, nullable=True)
    loan_term = Column(Integer, nullable=True)
    stamp_duty = Column(Float, nullable=True)

    weekly_rent = Column(Float, nullable=True)
    rental_status = Column(
        SqlEnum(RentalStatus, create_type=True, name="rentalstatus"),
        default=RentalStatus.UNPAID,
    )
    lease_start_date = Column(Date, nullable=True)
    lease_end_date = Column(Date, nullable=True)

    council_rate = Column(Float, nullable=True)
    water_rate = Column(Float, nullable=True)
    insurance_rate = Column(Float, nullable=True)
    property_management = Column(Float, nullable=True)
    maintenance_reserve = Column(Float, nullable=True)
    strata_fee = Column(Float, nullable=True)

    is_delete = Column(Boolean, default=False)

    # Relationships
    tenant = relationship("Tenant", back_populates="properties")
    user = relationship("User")  # ← user who added/created the property

    incomes = relationship("Income", back_populates="property")
    expenses = relationship("Expense", back_populates="property")

    def __repr__(self):
        return f"<Property(id={self.id}, tenant_id={self.tenant_id}, user_id={self.user_id}, address={self.address})>"
