# backend/user/models/tenant.py
from typing import List
from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .common import PkModel


class Tenant(PkModel):
    __tablename__ = "tenants"

    # Change from int to str to match User.id (UUID)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), nullable=False)
    name: Mapped[str] = mapped_column(String(100), nullable=False)  # Add String length

    # Relationships
    owner: Mapped["User"] = relationship("User", back_populates="owned_tenants") # Noqa:F821
    members: Mapped[List["User"]] = relationship(
        "User",
        secondary="user_groups",  # Group table
        primaryjoin="Tenant.id == Group.tenant_id",
        secondaryjoin="Group.user_id == User.id",
        viewonly=True,
        back_populates="member_tenants"
    )
    groups: Mapped[List["Group"]] = relationship(  # noqa: F821
        "Group", back_populates="tenant", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Tenant(id={self.id}, name={self.name}, user_id={self.user_id})>"
