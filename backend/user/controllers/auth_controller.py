from flask import jsonify
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
# from .extensions import bcrypt
from ..models.user import User
from ..models.tenant import Tenant
from ..models.group import Group, Groups
from werkzeug.exceptions import Conflict, BadRequest
from ..schema.auth import LoginRequest,SignupRequest
from ..utilities.token import create_access_token
from werkzeug.exceptions import Unauthorized, NotFound


def signup_user(data: SignupRequest, session: Session):
    if session.query(User).filter(User.email == data.email).first():
        raise Conflict("Email already registered")

    try:
        new_user = User(
            email=data.email,
            password=data.password,
            first_name=data.first_name,
            last_name=data.last_name,
            phone_number=data.phone_number,
            active=True
        )
        session.add(new_user)
        session.flush()

        new_tenant = Tenant(
            user_id=new_user.id,
            name=data.tenant_name
        )
        session.add(new_tenant)
        session.flush()

        # Assign group (role)
        new_group = Group(
            user_id=new_user.id,
            tenant_id=new_tenant.id,
            group=data.group,
            is_active=True
        )
        session.add(new_group)

        session.commit()

        # In production: Send verification email here
        # Example: send_verification_email(new_user.email)

        return {
            "message": "Registration successful - verification required",
            "user_id": new_user.id,
            "tenant_id": new_tenant.id,
            "group": data.group.value
        }

    except IntegrityError as e:
        session.rollback()
        raise BadRequest("Registration failed due to database error")


def login_user(data: LoginRequest, db: Session):
    user = db.query(User).filter(User.email == data.email).first()

    if not user or not user.check_password(data.password):
        raise Unauthorized("Invalid email or password")

    token = create_access_token(data={"sub": user.email, "tenant_id": user.tenants[0].id})
    return {"access_token": token, "token_type": "bearer"}


def forgot_password(email: str, db: Session):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise NotFound("Email not found")

    # You can generate a token and send via email
    token = create_access_token(data={"sub": user.email}, expires_minutes=10)
    # Send token by email (not implemented)
    return {"msg": "Reset link sent", "reset_token": token}


def reset_password(token: str, new_password: str, db: Session):
    # Decode token (you should implement decode_token in utilities)
    from backend.user.utilities.token import decode_token
    payload = decode_token(token)

    user = db.query(User).filter(User.email == payload["sub"]).first()
    if not user:
        raise NotFound("Invalid or expired token")

    user.password = new_password
    db.commit()
    return {"msg": "Password reset successful"}


