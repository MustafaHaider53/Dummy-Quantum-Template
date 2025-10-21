from sqlalchemy import  String, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .common import PkModel

class UserInvitation(PkModel):
    __tablename__ = "user_invitations"

    token: Mapped[str] = mapped_column(String(500), nullable=False)
    data: Mapped[dict] = mapped_column(JSON, nullable=False)