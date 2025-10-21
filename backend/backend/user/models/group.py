# backend/user/models/group.py
import datetime as dt
from sqlalchemy import Boolean, ForeignKey, Enum, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
import enum
from .common import PkModel
from backend.utilities.exceptions import CustomException


# Define the Groups enum
class Groups(enum.Enum):
    ADMIN = "ADMIN"
    PARTNER = "PARTNER"
    ADVISOR = "ADVISOR"


class Group(PkModel):
    __tablename__ = "user_groups"
    __table_args__ = (
        UniqueConstraint("user_id", "tenant_id", name="_user_tenant_uc"),
        {"extend_existing": True},  # Must come after all constraints
    )

    # Change from int to str to match User.id (UUID)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), nullable=False)
    tenant_id: Mapped[str] = mapped_column(ForeignKey("tenants.id"), nullable=False)
    group: Mapped[Groups] = mapped_column(Enum(Groups), nullable=False)

    assigned_at: Mapped[dt.datetime] = mapped_column(default=dt.datetime.utcnow)
    is_active: Mapped[bool] = mapped_column(Boolean(), default=True, nullable=False)

    # Relationships
    user: Mapped["User"] = relationship("User", back_populates="groups")  # noqa: F821
    tenant: Mapped["Tenant"] = relationship("Tenant", back_populates="groups")  # noqa: F821

    def __repr__(self) -> str:
        return f"<Group(user_id={self.user_id}, tenant_id={self.tenant_id}, role={self.group})>"

    def raise_exception_if_group_is_not_active(self):
        if not self.is_active:
            raise CustomException("Group is not active", 403)
