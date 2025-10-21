# from pydantic import BaseModel, EmailStr, Field, ConfigDict
# from typing import Optional, List
# from datetime import datetime
# from enum import Enum
#
#
# class PermissionLevel(str, Enum):
#     """Permission levels for role hierarchy."""
#     USER = "user"
#     MANAGER = "manager"
#     ADMIN = "admin"
#
#
# class UserBase(BaseModel):
#     """Base user schema."""
#     username: str = Field(..., min_length=3, max_length=25, description="Username")
#     email: EmailStr = Field(..., description="User email address")
#     first_name: Optional[str] = Field(None, max_length=30, description="First name")
#     last_name: Optional[str] = Field(None, max_length=30, description="Last name")
#     active: bool = Field(True, description="User account status")
#
#
# class UserCreate(UserBase):
#     """Schema for creating a new user."""
#     password: str = Field(..., min_length=6, max_length=40, description="User password")
#     tenant_name: str = Field(..., min_length=2, max_length=100, description="Organization name")
#
#
# class UserUpdate(BaseModel):
#     """Schema for updating a user."""
#     username: Optional[str] = Field(None, min_length=3, max_length=25)
#     email: Optional[EmailStr] = None
#     first_name: Optional[str] = Field(None, max_length=30)
#     last_name: Optional[str] = Field(None, max_length=30)
#     active: Optional[bool] = None
#     password: Optional[str] = Field(None, min_length=6, max_length=40)
#
#
# class UserResponse(UserBase):
#     """Schema for user response."""
#     model_config = ConfigDict(from_attributes=True)
#
#     id: int
#     tenant_id: int
#     created_at: datetime
#     updated_at: datetime
#     full_name: Optional[str] = None
#
#
# class RoleBase(BaseModel):
#     """Base role schema."""
#     name: str = Field(..., max_length=80, description="Role name")
#     description: Optional[str] = Field(None, description="Role description")
#     is_active: bool = Field(True, description="Role status")
#
#
# class RoleCreate(RoleBase):
#     """Schema for creating a new role."""
#     permissions: List[str] = Field(default_factory=list, description="List of permissions")
#     level: int = Field(1, ge=1, le=3, description="Role level (1=User, 2=Manager, 3=Admin)")
#
#
# class RoleUpdate(BaseModel):
#     """Schema for updating a role."""
#     name: Optional[str] = Field(None, max_length=80)
#     description: Optional[str] = None
#     permissions: Optional[List[str]] = None
#     level: Optional[int] = Field(None, ge=1, le=3)
#     is_active: Optional[bool] = None
#
#
# class RoleResponse(RoleBase):
#     """Schema for role response."""
#     model_config = ConfigDict(from_attributes=True)
#
#     id: int
#     tenant_id: int
#     permissions: List[str]
#     level: int
#     created_at: datetime
#     updated_at: datetime
#
#
# class TenantBase(BaseModel):
#     """Base tenant schema."""
#     name: str = Field(..., min_length=2, max_length=100, description="Tenant name")
#     description: Optional[str] = Field(None, description="Tenant description")
#     is_active: bool = Field(True, description="Tenant status")
#
#
# class TenantCreate(TenantBase):
#     """Schema for creating a new tenant."""
#     pass
#
#
# class TenantUpdate(BaseModel):
#     """Schema for updating a tenant."""
#     name: Optional[str] = Field(None, min_length=2, max_length=100)
#     description: Optional[str] = None
#     is_active: Optional[bool] = None
#
#
# class TenantResponse(TenantBase):
#     """Schema for tenant response."""
#     model_config = ConfigDict(from_attributes=True)
#
#     id: int
#     created_at: datetime
#     updated_at: datetime
#
#
# class UserRoleBase(BaseModel):
#     """Base user role assignment schema."""
#     role_name: str = Field(..., description="Role name to assign")
#
#
# class UserRoleCreate(UserRoleBase):
#     """Schema for creating a user role assignment."""
#     pass
#
#
# class UserRoleResponse(BaseModel):
#     """Schema for user role response."""
#     model_config = ConfigDict(from_attributes=True)
#
#     id: int
#     user_id: int
#     role_id: int
#     tenant_id: int
#     assigned_at: datetime
#     assigned_by: Optional[int] = None
#     is_active: bool
#     role: RoleResponse
#
#
# class LoginRequest(BaseModel):
#     """Schema for login request."""
#     username: str = Field(..., description="Username")
#     password: str = Field(..., description="Password")
#
#
# class LoginResponse(BaseModel):
#     """Schema for login response."""
#     access_token: str
#     token_type: str = "bearer"
#     user: UserResponse
#     permissions: List[str]
#     role: Optional[str] = None
#
#
# class PaginationParams(BaseModel):
#     """Schema for pagination parameters."""
#     page: int = Field(1, ge=1, description="Page number")
#     per_page: int = Field(20, ge=1, le=100, description="Items per page")
#
#
# class PaginatedResponse(BaseModel):
#     """Schema for paginated response."""
#     items: List[UserResponse]
#     total: int
#     page: int
#     per_page: int
#     pages: int
#
#
# class ErrorResponse(BaseModel):
#     """Schema for error response."""
#     error: str
#     message: str
#     status_code: int
#
#
# class SuccessResponse(BaseModel):
#     """Schema for success response."""
#     message: str
#     data: Optional[dict] = None
#
# class UserSignup:
#     """User signup request and response schemas."""
#
#     class Request(BaseModel):
#         """User signup request schema."""
#         username: str = Field(..., min_length=3, max_length=25, description="Username")
#         email: EmailStr = Field(..., description="User email address")
#         password: str = Field(..., min_length=6, max_length=40, description="User password")
#         tenant_name: str = Field(..., min_length=2, max_length=100, description="Organization name")
#         first_name: Optional[str] = Field(None, max_length=30, description="First name")
#         last_name: Optional[str] = Field(None, max_length=30, description="Last name")
#
#     class Response(BaseModel):
#         """User signup response schema."""
#         model_config = ConfigDict(from_attributes=True)
#
#         id: int
#         username: str
#         email: str
#         first_name: Optional[str] = None
#         last_name: Optional[str] = None
#         tenant_id: int
#         created_at: datetime
#         updated_at: datetime
#         full_name: Optional[str] = None