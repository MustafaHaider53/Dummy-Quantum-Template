# backend/user/models/user.py
from ..utilities.exceptions import CustomException
from typing import Optional, List

from flask_login import UserMixin
from sqlalchemy import String, Boolean, LargeBinary
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..models.common import PkModel
from ..extensions import bcrypt


class User(UserMixin, PkModel):
    __tablename__ = "users"

    email: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)
    _password: Mapped[bytes] = mapped_column(
        "password", LargeBinary(128), nullable=True
    )
    first_name: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)
    last_name: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)
    active: Mapped[bool] = mapped_column(Boolean(), default=False)
    is_admin: Mapped[bool] = mapped_column(Boolean(), default=False)
    phone_number: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)

    # Relationships
    tenant: Mapped["Tenant"] = relationship(back_populates="user")  # noqa: F821
    member_tenants: Mapped[List["Tenant"]] = relationship(  # noqa: F821
        "Tenant",
        secondary="user_groups",
        primaryjoin="User.id == Group.user_id",
        secondaryjoin="Group.tenant_id == Tenant.id",
        viewonly=True,
        back_populates="members",
    )  # noqa: F821
    groups: Mapped[List["Group"]] = relationship("Group", back_populates="user")  # noqa: F821

    @property
    def password(self) -> Optional[bytes]:
        return self._password

    @password.setter
    def password(self, value: str) -> None:
        self._password = bcrypt.generate_password_hash(value)

    def check_password(self, value: str) -> bool:
        return bcrypt.check_password_hash(self._password, value)

    @property
    def full_name(self) -> str:
        return f"{self.first_name} {self.last_name}"

    @property
    def tenants(self):
        """Combines owned and member tenants"""
        tenants = self.member_tenants
        tenants.append(self.tenant)
        return list({tenant.id: tenant for tenant in tenants}.values())

    def __repr__(self) -> str:
        return f"<User({self.email!r})>"

    def raise_if_user_inactive(self) -> bool:
        """raise exception if user is not active"""
        if self.active:
            return True
        else:
            raise CustomException(" User is not active ", 403)
