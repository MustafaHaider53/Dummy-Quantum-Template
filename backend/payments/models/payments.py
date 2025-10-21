# backend/user/models/tenant.py
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
import datetime as dt
from backend.user.models.common import PkModel
from datetime import datetime


class Subscription(PkModel):
    __tablename__ = "subscriptions"
    __table_args__ = {"extend_existing": True}

    # Change from int to str to match User.id (UUID)
    user_id: Mapped[str] = mapped_column(
        ForeignKey("users.id"), unique=True, nullable=False
    )
    tenant_id: Mapped[str] = mapped_column(
        ForeignKey("tenants.id"), unique=True, nullable=False
    )
    subscription_id: Mapped[str] = mapped_column(
        String(30), nullable=False
    )  # Add String length
    price_id: Mapped[str] = mapped_column(String(30), nullable=False)
    status: Mapped[str] = mapped_column(String(30), nullable=False)
    current_period_end: Mapped[dt.datetime] = mapped_column(DateTime, nullable=False)
    current_period_start: Mapped[dt.datetime] = mapped_column(DateTime, nullable=False)

    # Relationships
    user: Mapped["User"] = relationship(  # noqa:F821
        back_populates="subscription",
    )
    tenant: Mapped["Tenant"] = relationship(  # noqa:F821
        back_populates="subscription",
    )

    def __repr__(self) -> str:
        return f"<Subscription(id={self.id}, user_id={self.user_id}, tenant_id={self.tenant_id}, subscription_id={self.subscription_id}, price_id={self.price_id}, status={self.status}, current_period_end={self.current_period_end}, current_period_start={self.current_period_start})>"

    @property
    def is_active(self):
        return self.status == "active" and self.current_period_end > datetime.now()
