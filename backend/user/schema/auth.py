from pydantic import BaseModel, EmailStr, constr, validator
from enum import Enum


class Groups(str, Enum):
    ADMIN = "ADMIN"
    MEMBER = "MEMBER"
    GUEST = "GUEST"


class SignupRequest(BaseModel):
    email: EmailStr
    password: constr(min_length=8)
    first_name: str
    last_name: str
    phone_number: str
    tenant_name: str  # New tenant name to create
    group: Groups = Groups.MEMBER  # Default group

    @validator('phone_number')
    def validate_phone(cls, v):
        if not v.isdigit() or len(v) < 10:
            raise ValueError("Invalid phone number format")
        return v

class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str
