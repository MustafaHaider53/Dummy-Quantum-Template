# backend/user/models/tenant.py
from typing import List
from sqlalchemy import ForeignKey, String, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.utilities.exceptions import CustomException
from .common import PkModel


class Tenant(PkModel):
    __tablename__ = "tenants"
    __table_args__ = {"extend_existing": True}

    # Change from int to str to match User.id (UUID)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"))
    name: Mapped[str] = mapped_column(String(100), nullable=False)  # Add String length

    # Relationships
    user: Mapped["User"] = relationship(back_populates="tenant")  # noqa:F821
    members: Mapped[List["User"]] = relationship(  # noqa: F821
        "User",
        secondary="user_groups",  # Group table
        primaryjoin="Tenant.id == Group.tenant_id",
        secondaryjoin="Group.user_id == User.id",
        viewonly=True,
        back_populates="member_tenants",
    )
    groups: Mapped[List["Group"]] = relationship(  # noqa: F821
        "Group", back_populates="tenant", cascade="all, delete-orphan"
    )
    subscription: Mapped["Subscription"] = relationship(  # noqa
        "Subscription", back_populates="tenant"
    )
    trial_used: Mapped[bool] = mapped_column(Boolean, default=False)

    @property
    def get_subscription(self):
        if not self.subscription:
            raise CustomException("Tenant does not have an active subscription", 400)
        return self.subscription

    def __repr__(self) -> str:
        return f"<Tenant(id={self.id}, name={self.name}, user_id={self.user_id})>"
