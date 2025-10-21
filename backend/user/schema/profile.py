from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import Optional
from .auth import PasswordValidationMixin, ForgotPassword, Groups


class ProfileSchema(PasswordValidationMixin, BaseModel):
    first_name: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None

    @field_validator("password")
    def validate_password(cls, v):
        """Override with None check before parent validation"""
        if v is None:
            return None
        # Call parent class validator through the mixin
        return super().validate_password(v)


class InviteUser(ForgotPassword):
    role: Groups = Field(..., description="User role")
    tenant_id: str = Field(..., description="Tenant ID")
    email: EmailStr = Field(..., description="User email address")

    class Config(ForgotPassword.Config): ...
