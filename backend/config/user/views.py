# -*- coding: utf-8 -*-
"""User views."""
from flask import Blueprint, render_template
from pydantic import BaseModel, field_validator, EmailStr
from flask_pydantic import validate
from typing import Optional
import phonenumbers
from typing import Annotated


blueprint = Blueprint("user", __name__, url_prefix="/api/v1/users", static_folder="../static")

class ResponseModel(BaseModel):
  id: int
  age: int
  name: str
  nickname: Optional[str] = None

class RequestBodyModel(BaseModel):
  email: EmailStr
  password: str
  first_name : Optional[str]
  last_name : Optional[str]
  phone_number: str

  @field_validator("phone_number")
  def validate_phone(cls, field):
    try:
      parsed = phonenumbers.parse(field, None)
      if not phonenumbers.is_valid_number(parsed):
        raise ValueError("Invalid phone number")
    except Exception:
      raise ValueError("Invalid phone number format")
    return phonenumbers.format_number(parsed, phonenumbers.PhoneNumberFormat.E164)


# Example2: request body only
@blueprint.route("/signup", methods=["POST"])
@validate()
def post(body: RequestBodyModel):
  name = body.name
  nickname = body.nickname
  return ResponseModel(
    name=name, nickname=nickname,id=0, age=1000
    )

