from pydantic import BaseModel, EmailStr
from typing import Optional
from .auth import PasswordValidationMixin
from pydantic import model_validator


class ProfileSchema(PasswordValidationMixin, BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    password: Optional[str] = None
    phone_number: Optional[str] = None


class Profile(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    active: Optional[bool] = None
    phone_number: Optional[str] = None

    model_config = {"from_attributes": True}


class UpdatePasswordSchema(PasswordValidationMixin, BaseModel):
    password: str
    old_password: str
    confirm_password: str

    @model_validator(mode="after")
    def validate_passwords(self):
        """Validate password match"""
        if self.password != self.confirm_password:
            raise ValueError("confirm_password doesn't match password")
        return self
