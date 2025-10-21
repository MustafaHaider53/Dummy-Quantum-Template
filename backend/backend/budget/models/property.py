# will be update
from backend.user.models.common import PkModel
from backend.extensions import db


class Property(PkModel):
    """Property model for linking income/expenses"""

    __tablename__ = "properties"
    __table_args__ = {"extend_existing": True}

    user_id = db.Column(db.String(255), db.ForeignKey("users.id"), nullable=False)
    name = db.Column(db.String(255), nullable=False)
    address = db.Column(db.String(255), nullable=False)
    purchase_price = db.Column(db.Float)
    current_value = db.Column(db.Float)

    # Relationships
    owner = db.relationship("User", back_populates="properties")
    incomes = db.relationship("Income", back_populates="property")
    expenses = db.relationship("Expense", back_populates="property")
