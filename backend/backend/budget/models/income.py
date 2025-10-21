from backend.user.models.common import PkModel
from sqlalchemy import ForeignKey
from sqlalchemy.orm import mapped_column, relationship
from backend.extensions import db


class Income(PkModel):
    __tablename__ = "income"
    __table_args__ = {"extend_existing": True}

    user_id = db.Column(db.String(255), db.ForeignKey("users.id"), nullable=False)
    created_by_user_id = db.Column(
        db.String(255), db.ForeignKey("users.id"), nullable=True
    )
    property_id = mapped_column(
        db.String(255), ForeignKey("properties.id"), nullable=True
    )

    name = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(100), nullable=False)
    frequency = db.Column(db.String(20), nullable=False, default="Monthly")
    is_recurring = db.Column(db.Boolean, default=True)

    user = db.relationship(
        "User", foreign_keys=[user_id], back_populates="income_sources"
    )
    created_by_user = db.relationship("User", foreign_keys=[created_by_user_id])
    property = relationship("Property", back_populates="incomes")
