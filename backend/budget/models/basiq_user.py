from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey
from backend.extensions import db
from backend.user.models.common import PkModel


class BasiqUser(PkModel):
    __tablename__ = "basiq_users"

    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), unique=True)
    basiq_user_id: Mapped[str] = mapped_column(String(64), unique=True, nullable=False)

    user = relationship("User", back_populates="basiq_user")