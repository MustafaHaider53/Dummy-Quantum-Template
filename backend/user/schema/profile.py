from pydantic import BaseModel,EmailStr
from typing import Optional
from .auth import PasswordValidationMixin


class ProfileSchema(PasswordValidationMixin, BaseModel):
    first_name: Optional[str] = None
    email: Optional[EmailStr]= None
    password: Optional[str] = None

class ProfileResponeSchema(BaseModel):
    first_name: str
    email: EmailStr
    password: str

