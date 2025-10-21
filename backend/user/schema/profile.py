from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from .auth import PasswordValidationMixin, ForgotPassword, Groups
from typing import Annotated
from pydantic.types import StringConstraints


class ProfileSchema(PasswordValidationMixin, BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None
    phone_number: Optional[str] = None


class InviteUser(ForgotPassword):
    role: Groups = Field(..., description="User role")
    tenant_id: str = Field(..., description="Tenant ID")
    email: EmailStr = Annotated[
        EmailStr, StringConstraints(strip_whitespace=True, to_lower=True)
    ]

    class Config(ForgotPassword.Config): ...


class Profile(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    active: Optional[bool] = None
    phone_number: Optional[str] = None

    model_config = {"from_attributes": True}
