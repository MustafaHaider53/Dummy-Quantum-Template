# models/scenario.py
from backend.extensions import db
from datetime import datetime
from backend.user.models.common import PkModel
from sqlalchemy import (
    String,
    ForeignKey,
    Table,
    Column,
    DateTime,
    Float,
    Boolean,
    Integer,
    JSON,
)
from sqlalchemy.orm import relationship

scenario_properties = Table(
    "scenario_properties",
    db.Model.metadata,
    Column("scenario_id", String(255), ForeignKey("scenarios.id"), primary_key=True),
    Column("property_id", String(255), ForeignKey("properties.id"), primary_key=True),
    Column("created_at", DateTime, default=datetime.utcnow),
)


class Scenario(PkModel):
    __tablename__ = "scenarios"

    name = db.Column(String(100), nullable=False, default="Base")
    user_id = db.Column(String(255), ForeignKey("users.id"), nullable=False)

    # Relationships
    user = relationship("User", backref="scenarios")
    properties = relationship(
        "Property",
        secondary=scenario_properties,
        backref=db.backref("scenarios", lazy="dynamic"),
    )
    assumption = relationship(
        "ScenarioAssumption",
        uselist=False,
        backref="scenario",
        cascade="all, delete-orphan",
    )
    responses = relationship(
        "ScenarioResponses", backref="scenario", cascade="all, delete-orphan"
    )


class ScenarioAssumption(PkModel):
    __tablename__ = "scenario_assumptions"

    # Growth & Interest
    growth_rate = db.Column(Float, default=5.0, nullable=False)
    interest_rate = db.Column(Float, default=6.0, nullable=False)

    # Borrowing & Financing
    borrowing_capacity = db.Column(Float, default=600.0, nullable=False)
    savings_placed_offset = db.Column(Float, default=100.0, nullable=False)
    re_finance_new_purchase = db.Column(Float, default=100.0, nullable=False)

    # Economic Factors
    inflation = db.Column(Float, default=2.5, nullable=False)

    # Rental & Occupancy
    occupancy_rate = db.Column(Float, default=92.0, nullable=False)
    rental_yield = db.Column(Float, default=4.0, nullable=False)
    rental_increase_pa = db.Column(Float, default=5.0, nullable=False)

    # Acquisition & Costs
    acquisition_costs = db.Column(Float, default=6.0, nullable=False)
    pay_lmi_future_purchases = db.Column(Boolean, default=False, nullable=False)
    renovation_return = db.Column(Float, default=200.0, nullable=False)
    ba_expenses = db.Column(Float, default=0.0, nullable=False)
    new_loan_amount = db.Column(Float, default=80.0, nullable=False)
    wage_growth = db.Column(Float, default=2.5, nullable=False)
    selling_costs = db.Column(Float, default=3.0, nullable=False)

    # Capital Gains Tax
    cgt_rate = db.Column(Float, default=45.0, nullable=False)
    cgt_discount = db.Column(Float, default=50.0, nullable=False)

    # Commercial Properties
    commercial_growth_rate = db.Column(Float, default=4.0, nullable=False)
    commercial_rental_yield = db.Column(Float, default=7.0, nullable=False)
    commercial_interest_rate = db.Column(Float, default=7.0, nullable=False)
    commercial_new_loan_amount = db.Column(Float, default=70.0, nullable=False)
    commercial_property_management = db.Column(Float, default=0.0, nullable=False)

    # Superannuation
    super_contribution_cap = db.Column(Float, default=27500.0, nullable=False)
    super_savings_growth_rate = db.Column(Float, default=5.0, nullable=False)
    super_interest_rate = db.Column(Float, default=7.0, nullable=False)
    super_transfer_age = db.Column(Float, default=67.0, nullable=False)
    super_cgt_rate = db.Column(Float, default=15.0, nullable=False)
    super_cgt_discount = db.Column(Float, default=33.0, nullable=False)
    super_savings_offset = db.Column(Float, default=100.0, nullable=False)

    scenario_id = db.Column(String(255), ForeignKey("scenarios.id"), nullable=False)


class ScenarioResponses(PkModel):
    __tablename__ = "scenario_responses"

    year = db.Column(Integer, nullable=False)
    scenario_id = db.Column(String(255), ForeignKey("scenarios.id"), nullable=False)
    property_id = db.Column(String(255), ForeignKey("properties.id"), nullable=False)

    equity_postion = db.Column(JSON)
    passive_income = db.Column(JSON)
    borrowing_capacity = db.Column(JSON)
    monthly_savings = db.Column(JSON)
