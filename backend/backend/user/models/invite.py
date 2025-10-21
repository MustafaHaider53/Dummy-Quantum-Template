from sqlalchemy import String, JSON
from sqlalchemy.orm import Mapped, mapped_column

from .common import PkModel


class UserInvitation(PkModel):
    __tablename__ = "user_invitations"
    __table_args__ = {"extend_existing": True}

    token: Mapped[str] = mapped_column(String(500), nullable=False)
    data: Mapped[dict] = mapped_column(JSON, nullable=False)
