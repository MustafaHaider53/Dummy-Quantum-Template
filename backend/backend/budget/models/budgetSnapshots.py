from backend.extensions import db
from ...user.models.common import PkModel


class BudgetSnapshot(PkModel):
    __tablename__ = "budget_snapshots"
    __table_args__ = {"extend_existing": True}

    user_id = db.Column(db.String(255), db.ForeignKey("users.id"), nullable=False)
    ai_analysis = db.Column(db.JSON)
