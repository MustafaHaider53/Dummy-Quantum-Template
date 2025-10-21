from ...user.models.common import PkModel
from backend.extensions import db


class Household(PkModel):
    __tablename__ = "households"

    name = db.Column(db.String(100), nullable=False)
    primary_user_id = db.Column(db.String, db.ForeignKey("users.id"), nullable=False)

    primary_user = db.relationship(
        "User",
        foreign_keys=[primary_user_id],
        back_populates="owned_household",
        post_update=True,
    )

    members = db.relationship(
        "User", back_populates="household", foreign_keys="User.household_id"
    )
