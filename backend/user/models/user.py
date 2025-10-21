# backend/user/models/user.py
import datetime as dt
from typing import Optional, List

from flask_login import UserMixin
from sqlalchemy import String, Boolean, LargeBinary
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..models.common import PkModel
from ..extensions import bcrypt

class User(UserMixin, PkModel):
    __tablename__ = "users"

    email: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)
    _password: Mapped[bytes] = mapped_column("password", LargeBinary(128), nullable=True)
    first_name: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)
    last_name: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)
    active: Mapped[bool] = mapped_column(Boolean(), default=False)
    is_admin: Mapped[bool] = mapped_column(Boolean(), default=False)
    phone_number: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)

    # Relationships
    tenants: Mapped[List["Tenant"]] = relationship("Tenant", back_populates="user")
    groups: Mapped[List["Group"]] = relationship("Group", back_populates="user")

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

    def __repr__(self) -> str:
        return f"<User({self.email!r})>"