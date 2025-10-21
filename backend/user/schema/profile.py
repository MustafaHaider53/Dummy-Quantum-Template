from pydantic import BaseModel, EmailStr
from typing import Optional
from .auth import PasswordValidationMixin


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
