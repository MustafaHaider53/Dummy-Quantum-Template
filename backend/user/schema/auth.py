from pydantic import BaseModel, EmailStr, constr, validator, field_validator, Field
from enum import Enum
import phonenumbers
from phonenumbers.phonenumberutil import NumberParseException
from typing import Annotated, Optional
from pydantic.types import StringConstraints
import re


class Groups(str, Enum):
    ADMIN = "ADMIN"
    PARTNER = "PARTNER"
    ADVISOR = "ADVISOR"


class SignupRequest(BaseModel):
    email: EmailStr
    password: Annotated[str, StringConstraints(strip_whitespace=True, min_length=8)]
    first_name: str
    last_name: str
    phone_number: str

    @field_validator("phone_number")
    def validate_phone(cls, v):
        try:
            phone_obj = phonenumbers.parse(v, None)
            # Return the phone number as a string in E.164 format
            return phonenumbers.format_number(
                phone_obj, phonenumbers.PhoneNumberFormat.E164
            )
        except NumberParseException as e:
            raise ValueError(f"Invalid phone number: {e._msg}")

    @validator("password")
    def validate_password(cls, v):
        """Validate password strength"""
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters long")

        if not re.search(r"[A-Z]", v):
            raise ValueError("Password must contain at least one uppercase letter")

        if not re.search(r"[a-z]", v):
            raise ValueError("Password must contain at least one lowercase letter")

        if not re.search(r"\d", v):
            raise ValueError("Password must contain at least one digit")

        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', v):
            raise ValueError("Password must contain at least one special character")

        return v

    @validator("first_name", "last_name")
    def validate_names(cls, v):
        """Validate name fields"""
        if not v.strip():
            raise ValueError("Name cannot be empty or whitespace only")

        if not re.match(r"^[a-zA-Z\s\-\'\.]+$", v):
            raise ValueError(
                "Name can only contain letters, spaces, hyphens, apostrophes, and periods"
            )

        return v.strip()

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


class ForgotPassword(BaseModel):
    email: EmailStr = Annotated[
        str, StringConstraints(strip_whitespace=True, to_lower=True)
    ]

    class Config:
        json_schema_extra = {"example": {"email": "john.doe@example.com"}}


class InviteUser(ForgotPassword):
    role: Groups = Field(..., description="User role")
    tenant_id: str = Field(..., description="Tenant ID")
    email: EmailStr = Field(..., description="User email address")
    class Config(ForgotPassword.Config): ...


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
    
    @validator('verification_code')
    def validate_verification_code(cls, v):
        if not v or len(v) != 6:
            raise ValueError('Verification code must be 6 digits')
        if not v.isdigit():
            raise ValueError('Verification code must contain only digits')
        return v
    

class ResetPasswordRequest(BaseModel):
    """Schema for reset password request"""

    email: EmailStr
    verification_code: str
    new_password: str = Field(
        ..., min_length=8, max_length=128, description="New password"
    )

    @validator('verification_code')
    def validate_verification_code(cls, v):
        if not v or len(v) != 6:
            raise ValueError('Verification code must be 6 digits')
        if not v.isdigit():
            raise ValueError('Verification code must contain only digits')
        return v
    
    @validator('new_password')
    def validate_new_password(cls, v):
        if len(v) < 6:
            raise ValueError('Password must be at least 6 characters long')
        return v

    @validator("new_password")
    def validate_new_password(cls, v):
        """Validate new password strength"""
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters long")

        if not re.search(r"[A-Z]", v):
            raise ValueError("Password must contain at least one uppercase letter")

        if not re.search(r"[a-z]", v):
            raise ValueError("Password must contain at least one lowercase letter")

        if not re.search(r"\d", v):
            raise ValueError("Password must contain at least one digit")

        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', v):
            raise ValueError("Password must contain at least one special character")

        return v

    class Config:
        json_schema_extra = {
            "example": {
                "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "new_password": "NewSecurePass123!",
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





