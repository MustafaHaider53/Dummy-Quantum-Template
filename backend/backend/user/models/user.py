from backend.utilities.exceptions import CustomException
from typing import Optional, List, TYPE_CHECKING

from flask_login import UserMixin
from sqlalchemy import String, Boolean, LargeBinary, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.extensions import bcrypt, db
from ..models.common import PkModel

if TYPE_CHECKING:
    from backend.budget.models.income import Income
    from backend.budget.models.expense import Expense
    from backend.user.models.tenant import Tenant
    from backend.properties.models.property import Property


class User(UserMixin, PkModel):
    __tablename__ = "users"
    __table_args__ = {"extend_existing": True}

    email: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)
    _password: Mapped[bytes] = mapped_column("password", LargeBinary(128), nullable=True)
    first_name: Mapped[Optional[str]] = mapped_column(String(30))
    last_name: Mapped[Optional[str]] = mapped_column(String(30))
    active: Mapped[bool] = mapped_column(Boolean(), default=False)
    is_admin: Mapped[bool] = mapped_column(Boolean(), default=False)
    phone_number: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)

    # Relationships
    subscription: Mapped["Subscription"] = relationship("Subscription", back_populates="user")

    tenant: Mapped["Tenant"] = relationship("Tenant", back_populates="user")
    member_tenants: Mapped[List["Tenant"]] = relationship(
        "Tenant",
        secondary="user_groups",
        primaryjoin="User.id == Group.user_id",
        secondaryjoin="Group.tenant_id == Tenant.id",
        viewonly=True,
        back_populates="members",
    )  # noqa: F821
    groups: Mapped[List["Group"]] = relationship("Group", back_populates="user")

    properties: Mapped[List["Property"]] = relationship(
        "Property", back_populates="user", cascade="all, delete-orphan"
    )
    incomes: Mapped[List["Income"]] = relationship(
        "Income", back_populates="user", cascade="all, delete-orphan"
    )
    expenses: Mapped[List["Expense"]] = relationship(
        "Expense", back_populates="user", cascade="all, delete-orphan"
    )

    customer_id: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)
    basiq_user: Mapped["BasiqUser"] = relationship(
        "BasiqUser", uselist=False, back_populates="user", cascade="all, delete-orphan"
    )

    # Household relationships
    household_id = db.Column(db.String, db.ForeignKey("households.id"), nullable=True)
    household = relationship("Household", foreign_keys=[household_id], back_populates="members")
    owned_household = relationship(
        "Household",
        foreign_keys="Household.primary_user_id",
        back_populates="primary_user",
        uselist=False,
    )
    snapshots = relationship("Snapshot", back_populates="user", cascade="all, delete-orphan")

    @property
    def household_joined_at(self):
        return self.created_at

    @property
    def customer(self):
        from backend.payments.controllers.payments_controller import create_customer

        if self.customer_id is None:
            customer = create_customer(self)
            self.customer_id = customer.id
            db.session.add(self)
            db.session.commit()
        return self.customer_id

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
        return f"{self.first_name or ''} {self.last_name or ''}".strip()

    @property
    def tenants(self):
        """Combines owned and member tenants"""
        tenants = self.member_tenants
        tenants.append(self.tenant)
        return list({tenant.id: tenant for tenant in tenants}.values())

    @property
    def token(self):
        from utilities.token import create_user_access_token
        return create_user_access_token(user=self)

    def __repr__(self) -> str:
        return f"<User({self.email!r})>"

    def raise_if_user_inactive(self) -> bool:
        """Raise exception if user is inactive"""
        if not self.active:
            raise CustomException("User is not active", 403)
        return True

    def get_customer_info(self):
        from backend.payments.controllers.payments_controller import create_customer
        return create_customer(self)
