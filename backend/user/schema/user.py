from pydantic import BaseModel, EmailStr
from typing import Optional
from enum import Enum


class UserBase(BaseModel):
    email: EmailStr
    first_name: Optional[str]
    last_name: Optional[str]
    phone_number: Optional[str]


class UserCreate(UserBase):
    password: str
    tenant_id: int


class UserOut(UserBase):
    id: int
    is_admin: bool

    class Config:
        orm_mode = True
