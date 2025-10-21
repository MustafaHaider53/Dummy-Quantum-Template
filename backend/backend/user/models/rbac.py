from .common import PkModel
from sqlalchemy import String, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from typing import List


class Permission(PkModel):
    __tablename__ = "permissions"
    __table_args__ = {"extend_existing": True}
    name: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)
    role_permissions: Mapped[List["RolePermission"]] = relationship(
        "RolePermission", back_populates="permission", cascade="all, delete-orphan"
    )


class RolePermission(PkModel):
    __tablename__ = "role_permissions"
    __table_args__ = {"extend_existing": True}
    role = mapped_column(String(10), unique=True, nullable=False)
    permission_id: Mapped[str] = mapped_column(
        ForeignKey("permissions.id"), nullable=False
    )

    permission: Mapped["Permission"] = relationship(
        "Permission", back_populates="role_permissions"
    )
