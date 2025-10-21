# -*- coding: utf-8 -*-
"""User models with role-based permission system."""
import datetime as dt
from typing import Optional, List, Dict, Any
from enum import Enum

from flask_login import UserMixin
from sqlalchemy import String, Boolean, LargeBinary, ForeignKey, Text, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from config.database import PkModel, db
from config.extensions import bcrypt
from config.enums import Groups

# Predefined permissions
PREDEFINED_PERMISSIONS = {
    Groups.ADMIN: [],
    Groups.ADVISOR: [],
    Groups.PARTNER: [],
}

# Role hierarchy with predefined permissions


class Tenant(PkModel):
    """A tenant for multi-tenancy support."""
    __tablename__ = "tenants"

    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    groups: Mapped[list["Group"]] = relationship(back_populates="Group", cascade="all, delete-orphan")
    # Relationships


    def __repr__(self) -> str:
        return f"<Tenant({self.id})><User({self.id})>"


class Group(PkModel):
    """User-Role assignment within a tenant."""
    
    __tablename__ = "groups"
    
    # Foreign keys
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    tenant_id: Mapped[int] = mapped_column(ForeignKey("tenants.id"), nullable=False)
    group = mapped_column(Groups, nullable = False)
    # Assignment tracking
    assigned_at: Mapped[dt.datetime] = mapped_column(nullable=False, default=dt.datetime.now)
    is_active: Mapped[bool] = mapped_column(Boolean(), default=True, nullable=False)
    
    # Relationships
    user: Mapped["User"] = relationship("User", foreign_keys=[user_id], back_populates="users")
    tenant: Mapped["Tenant"] = relationship("Tenant", back_populates="tenants")

    def __repr__(self) -> str:
        return f"<UserRole(user_id={self.user_id}, role_id={self.role_id}, tenant_id={self.tenant_id})>"


class User(UserMixin, PkModel):
    """A user of the app with role-based permissions."""

    __tablename__ = "users"
    
    email: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)
    _password: Mapped[bytes] = mapped_column("password", LargeBinary(128), nullable=True)
    first_name: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)
    last_name: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)
    active: Mapped[bool] = mapped_column(Boolean(), default=False)
    is_admin: Mapped[bool] = mapped_column(Boolean(), default=False)
    phone_number: Mapped[str] = mapped_column(String(30), nullable=False)

    @property
    def password(self) -> Optional[bytes]:
        """Hashed password."""
        return self._password

    @password.setter
    def password(self, value: str) -> None:
        """Set password."""
        self._password = bcrypt.generate_password_hash(value)

    def check_password(self, value: str) -> bool:
        """Check password."""
        return bcrypt.check_password_hash(self._password, value)

    @property
    def full_name(self) -> str:
        """Full user name."""
        return f"{self.first_name} {self.last_name}"


    def __repr__(self) -> str:
        return f"<User({self.email!r})>"