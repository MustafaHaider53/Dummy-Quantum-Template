from backend.user.models.common import PkModel
from sqlalchemy import ForeignKey
from sqlalchemy.orm import relationship
from backend.extensions import db


class Expense(PkModel):
    __tablename__ = "expenses"

    tenant_id = db.Column(db.String(255), db.ForeignKey("tenants.id"), nullable=False)
    user_id = db.Column(db.String(255), db.ForeignKey("users.id"), nullable=True)
    property_id = db.Column(db.String(255), db.ForeignKey("properties.id"), nullable=False)

    name = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(100), nullable=False)
    frequency = db.Column(db.String(20), default="Monthly")
    is_recurring = db.Column(db.Boolean, default=True)
    risk_level = db.Column(db.String(20), default="low")
    is_essential = db.Column(db.Boolean, default=True)
    is_debt_payment = db.Column(db.Boolean, default=False)

    tenant = relationship("Tenant", back_populates="expenses")
    user = relationship("User")
    property = relationship("Property", back_populates="expenses")

    def __repr__(self):
        return (
            f"<Expense(id={self.id}, tenant_id={self.tenant_id}, property_id={self.property_id}, "
            f"name={self.name}, amount={self.amount}, category={self.category})>"
        )
