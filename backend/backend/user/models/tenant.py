# backend/user/models/tenant.py
from typing import List
from sqlalchemy import ForeignKey, String, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.utilities.exceptions import CustomException
from .common import PkModel


class Tenant(PkModel):
    __tablename__ = "tenants"
    __table_args__ = {"extend_existing": True}

    # Main owner (created by user)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"))
    name: Mapped[str] = mapped_column(String(100), nullable=False)

    # Relationships
    user: Mapped["User"] = relationship(back_populates="tenant")

    members: Mapped[List["User"]] = relationship(
        "User",
        secondary="user_groups",  # Many-to-many
        primaryjoin="Tenant.id == Group.tenant_id",
        secondaryjoin="Group.user_id == User.id",
        viewonly=True,
        back_populates="member_tenants",
    )

    groups: Mapped[List["Group"]] = relationship(
        "Group", back_populates="tenant", cascade="all, delete-orphan"
    )

    subscription: Mapped["Subscription"] = relationship(
        "Subscription", back_populates="tenant"
    )

    properties: Mapped[List["Property"]] = relationship(
        "Property", back_populates="tenant", cascade="all, delete-orphan"
    )
    incomes: Mapped[List["Income"]] = relationship(
        "Income", back_populates="tenant", cascade="all, delete-orphan"
    )

    expenses: Mapped[List["Expense"]] = relationship(
        "Expense", back_populates="tenant", cascade="all, delete-orphan"
    )

    trial_used: Mapped[bool] = mapped_column(Boolean, default=False)

    @property
    def get_subscription(self):
        if not self.subscription:
            raise CustomException("Tenant does not have an active subscription", 400)
        return self.subscription

    def __repr__(self) -> str:
        return f"<Tenant(id={self.id}, name={self.name}, user_id={self.user_id})>"
