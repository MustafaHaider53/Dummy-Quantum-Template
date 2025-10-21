from ...user.models.common import PkModel
from sqlalchemy import String, Boolean, Integer, Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.extensions import db


class Expense(PkModel):
    """Expense with many-to-one to User (no direct Budget link)"""

    __tablename__ = "expenses"
    __table_args__ = {"extend_existing": True}

    user_id = db.Column(db.String(255), db.ForeignKey("users.id"), nullable=False)
    property_id = mapped_column(db.String(255), ForeignKey("properties.id"), nullable=True)
    name = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(100), nullable=False)  # 'Housing', 'Transport', etc.
    frequency = db.Column(db.String(20), nullable=False, default="Monthly")
    is_recurring = db.Column(db.Boolean, default=True)
    risk_level = db.Column(db.String(20), default="low")  # 'high', 'medium', 'low'
    is_essential = db.Column(db.Boolean, default=True)
    is_debt_payment = db.Column(db.Boolean, default=False)

    user = db.relationship("User", back_populates="expenses")
    property = relationship("Property", back_populates="expenses")
