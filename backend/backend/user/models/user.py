# backend/user/models/user.py
from backend.utilities.exceptions import CustomException
from typing import Optional, List, TYPE_CHECKING

from flask_login import UserMixin
from sqlalchemy import String, Boolean, LargeBinary
from sqlalchemy.orm import Mapped, mapped_column, relationship
from ..models.common import PkModel
from backend.extensions import bcrypt, db

if TYPE_CHECKING:
    from backend.budget.models.income import Income
    from backend.budget.models.expense import Expense  # Add this import


class User(UserMixin, PkModel):
    __tablename__ = "users"
    __table_args__ = {"extend_existing": True}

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
    subscription: Mapped["Subscription"] = relationship(  # noqa
        "Subscription", back_populates="user"
    )
    tenant: Mapped["Tenant"] = relationship("Tenant", back_populates="user")  # noqa: F821
    member_tenants: Mapped[List["Tenant"]] = relationship(  # noqa: F821
        "Tenant",
        secondary="user_groups",
        primaryjoin="User.id == Group.user_id",
        secondaryjoin="Group.tenant_id == Tenant.id",
        viewonly=True,
        back_populates="members",
    )  # noqa: F821
    groups: Mapped[List["Group"]] = relationship("Group", back_populates="user")  # noqa: F821
    expenses: Mapped[List["Expense"]] = relationship(
        "Expense",
        foreign_keys="[Expense.user_id]",
        back_populates="user",
        cascade="all, delete-orphan",
        lazy="dynamic",
    )
    created_expenses: Mapped[List["Expense"]] = relationship(
        "Expense",
        foreign_keys="[Expense.created_by_user_id]",  # Explicit foreign key
        cascade="all, delete-orphan",
        lazy="dynamic",
    )

    customer_id: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)

    income_sources: Mapped[List["Income"]] = relationship(
        "Income",
        foreign_keys="[Income.user_id]",
        back_populates="user",
        cascade="all, delete-orphan",
        lazy="dynamic",
    )

    created_incomes: Mapped[List["Income"]] = relationship(
        "Income",
        foreign_keys="[Income.created_by_user_id]",  # Explicit foreign key
        cascade="all, delete-orphan",
        lazy="dynamic",
    )

    properties = relationship(
        "backend.portfolio.models.property.Property", back_populates="owner"
    )

    basiq_user: Mapped["BasiqUser"] = relationship(  # noqa
        "BasiqUser", uselist=False, back_populates="user", cascade="all, delete-orphan"
    )

    household_id = db.Column(db.String, db.ForeignKey("households.id"), nullable=True)

    # Relationship to household (as member)
    household = db.relationship(
        "Household", foreign_keys=[household_id], back_populates="members"
    )

    # Relationship to owned household (as primary user)
    owned_household = db.relationship(
        "Household",
        foreign_keys="Household.primary_user_id",
        back_populates="primary_user",
        uselist=False,
    )
    snapshots = db.relationship(
        "Snapshot", back_populates="user", cascade="all, delete-orphan"
    )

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
        return f"{self.first_name} {self.last_name}"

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
        """raise exception if user is not active"""
        if self.active:
            return True
        else:
            raise CustomException(" User is not active ", 403)

    def get_customer_info(self):
        from backend.payments.controllers.payments_controller import create_customer

        customer = create_customer(self)
        return customer
