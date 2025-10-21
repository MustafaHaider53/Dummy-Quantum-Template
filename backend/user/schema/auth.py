from pydantic import BaseModel, EmailStr, field_validator, Field
from enum import Enum
import phonenumbers
from phonenumbers.phonenumberutil import NumberParseException
from typing import Annotated, Optional
from pydantic.types import StringConstraints
import re


class PasswordValidationMixin:
    """Mixin class for password validation logic"""

    @field_validator("password")
    def validate_password(cls, v):
        """Validate password strength"""

        return None if v is None else validate_password_strength(v)


def validate_password_strength(password: str) -> str:
    """
    Utility function to validate password strength.

    Args:
        password: The password to validate

    Returns:
        The validated password

    Raises:
        ValueError: If password doesn't meet strength requirements
    """
    if len(password) < 8:
        raise ValueError("Password must be at least 8 characters long")

    if not re.search(r"[A-Z]", password):
        raise ValueError("Password must contain at least one uppercase letter")

    if not re.search(r"[a-z]", password):
        raise ValueError("Password must contain at least one lowercase letter")

    if not re.search(r"\d", password):
        raise ValueError("Password must contain at least one digit")

    if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
        raise ValueError("Password must contain at least one special character")

    return password


class Groups(str, Enum):
    ADMIN = "ADMIN"
    PARTNER = "PARTNER"
    ADVISOR = "ADVISOR"


class SignupRequest(PasswordValidationMixin, BaseModel):
    email: Annotated[EmailStr, StringConstraints(strip_whitespace=True, to_lower=True)]
    password: Annotated[str, StringConstraints(strip_whitespace=True, min_length=8)]
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone_number: str
    token: Optional[str] = None

    @field_validator("phone_number")
    def validate_phone(cls, v):
        try:
            if v:
                phone_obj = phonenumbers.parse(v, None)
                # Return the phone number as a string in E.164 format
                return phonenumbers.format_number(
                    phone_obj, phonenumbers.PhoneNumberFormat.E164
                )
        except NumberParseException as e:
            raise ValueError(f"Invalid phone number: {e._msg}")

    @field_validator("first_name", "last_name")
    def validate_names(cls, v):
        """Validate name fields"""

        if v and not re.match(r"^[a-zA-Z\s\-\'\.]+$", v):
            raise ValueError(
                "Name can only contain letters, spaces, hyphens, apostrophes, and periods"
            )
        return v.strip() if v else None

    class Config:
        json_schema_extra = {
            "example": {
                "email": "john.doe@example.com",
                "password": "SecurePass123!",
                "first_name": "John",
                "last_name": "Doe",
                "phone_number": "+1234567890",
            }
        }


class OtpRequest(BaseModel):
    otp: Annotated[str, StringConstraints(strip_whitespace=True, to_lower=True)]


class ForgotPassword(BaseModel):
    email: EmailStr = Annotated[
        str, StringConstraints(strip_whitespace=True, to_lower=True)
    ]

    class Config:
        json_schema_extra = {"example": {"email": "john.doe@example.com"}}


# class InviteUser(ForgotPassword):
#     role: Groups = Field(..., description="User role")
#     tenant_id: str = Field(..., description="Tenant ID")
#     email: EmailStr = Field(..., description="User email address")

#     class Config(ForgotPassword.Config): ...


class LoginRequest(BaseModel):
    """Schema for user login request"""

    email: EmailStr = Field(..., description="User email address")
    password: str = Field(..., min_length=1, description="User password")

    class Config:
        json_schema_extra = {
            "example": {"email": "john.doe@example.com", "password": "SecurePass123!"}
        }


class ForgotPasswordRequest(BaseModel):
    """Schema for forgot password request"""

    email: EmailStr = Field(..., description="User email address")

    class Config:
        json_schema_extra = {"example": {"email": "john.doe@example.com"}}


class VerifyResetCode(BaseModel):
    email: EmailStr
    verification_code: str

    @field_validator("verification_code")
    def validate_verification_code(cls, v):
        if not v or len(v) != 6:
            raise ValueError("Verification code must be 6 digits")
        if not v.isdigit():
            raise ValueError("Verification code must contain only digits")
        return v


class SwitchAccount(BaseModel):
    group_id: str


class UpdateGroupRole(BaseModel):
    group_id: str
    group: Groups


class ResetPasswordRequest(PasswordValidationMixin, BaseModel):
    """Schema for reset password request"""

    verification_code: str
    password: str = Field(..., min_length=8, max_length=128, description="New password")

    @field_validator("verification_code")
    def validate_verification_code(cls, v):
        if not v or len(v) != 6:
            raise ValueError("Verification code must be 6 digits")
        if not v.isdigit():
            raise ValueError("Verification code must contain only digits")
        return v

    class Config:
        json_schema_extra = {
            "example": {
                "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "password": "NewSecurePass123!",
            }
        }


# Response Schemas
class SignupResponse(BaseModel):
    """Schema for user registration response"""

    message: str
    user_id: int
    tenant_id: int
    group: str
    phone_number: str
    first_name: str
    last_name: str
    email: str

    class Config:
        json_schema_extra = {
            "example": {
                "message": "Registration successful - verification required",
                "user_id": 1,
                "tenant_id": 1,
                "group": "ADMIN",
                "phone_number": "+1234567890",
                "first_name": "John",
                "last_name": "Doe",
                "email": "john.doe@example.com",
            }
        }


class LoginResponse(BaseModel):
    """Schema for user login response"""

    access_token: str
    token_type: str = "bearer"

    class Config:
        json_schema_extra = {
            "example": {
                "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "token_type": "bearer",
            }
        }


class ForgotPasswordResponse(BaseModel):
    """Schema for forgot password response"""

    message: str
    reset_token: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "message": "Reset link sent",
                "reset_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
            }
        }


class ResetPasswordResponse(BaseModel):
    """Schema for reset password response"""

    message: str

    class Config:
        json_schema_extra = {"example": {"message": "Password reset successful"}}


class ErrorResponse(BaseModel):
    """Schema for error responses"""

    error: str
    message: str
    details: Optional[dict] = None

    class Config:
        json_schema_extra = {
            "example": {
                "error": "validation_error",
                "message": "Invalid input data",
                "details": {
                    "password": ["Password must contain at least one uppercase letter"]
                },
            }
        }


class Pagination(BaseModel):
    page: int
    per_page: int


class UserSchema(BaseModel):
    id: str
    email: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None

    class Config:
        from_attributes = True


class TenantSchema(BaseModel):
    id: str
    user: UserSchema

    class Config:
        from_attributes = True


class GroupSchema(BaseModel):
    id: str
    tenant: TenantSchema
    group: str
    user: UserSchema

    class Config:
        orm_mode = True
        from_attributes = True


class InviteUser(ForgotPassword):
    role: Groups = Field(..., description="User role")
    tenant_id: str = Field(..., description="Tenant ID")
    email: EmailStr = Annotated[
        EmailStr, StringConstraints(strip_whitespace=True, to_lower=True)
    ]

    class Config(ForgotPassword.Config): ...
