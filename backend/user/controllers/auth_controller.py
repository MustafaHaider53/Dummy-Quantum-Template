# backend/user/controllers/auth_controller.py
import logging
from datetime import datetime, timedelta
from typing import Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from werkzeug.exceptions import Conflict, BadRequest, Unauthorized, NotFound, InternalServerError

from ..models.user import User
from ..models.tenant import Tenant
from ..models.group import Group, Groups
from ..schema.auth import LoginRequest, SignupRequest
from ..utilities.token import create_access_token, decode_token

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class AuthController:
    
    @staticmethod
    def signup_user(data: SignupRequest, session: Session) -> Dict[str, Any]:
        try:
            existing_user = session.query(User).filter(User.email == data.email).first()
            if existing_user:
                logger.warning(f"Registration attempt with existing email: {data.email}")
                raise Conflict("Email already registered")
            
            if not data.email or not data.password:
                raise BadRequest("Email and password are required")
            new_user = User(
                email=data.email.lower().strip(),
                password=data.password,
                first_name=data.first_name.strip(),
                last_name=data.last_name.strip(),
                phone_number=data.phone_number.strip(),
                active=True
            )
            
            session.add(new_user)
            session.flush()
            
            new_tenant = Tenant(
                user_id=new_user.id,
                name=str(new_user.id)
            )
            session.add(new_tenant)
            session.flush()

            user_group = Group(
                user_id=new_user.id,
                tenant_id=new_tenant.id,
                group=Groups.ADMIN,
                is_active=True
            )
            session.add(user_group)
            
            session.commit()
            
            logger.info(f"User successfully registered: {new_user.email} (ID: {new_user.id})")
            
            return {
                "message": "Registration successful",
                "user_id": new_user.id,
                "tenant_id": new_tenant.id,
                "group": user_group.group.value,
                "phone_number": new_user.phone_number,
                "first_name": new_user.first_name,
                "last_name": new_user.last_name,
                "email": new_user.email
            }
            
        except (Conflict, BadRequest):
            session.rollback()
            raise
        except IntegrityError:
            session.rollback()
            raise
        except SQLAlchemyError:
            session.rollback()
            raise
        except Exception:
            session.rollback()
            raise
    
    @staticmethod
    def login_user(data: LoginRequest, session: Session) -> Dict[str, Any]:
        try:
            if not data.email or not data.password:
                raise BadRequest("Email and password are required")
            
            user = session.query(User).filter(
                User.email == data.email.lower().strip()
            ).first()
            
            if not user:
                logger.warning(f"Login attempt with non-existent email: {data.email}")
                raise Unauthorized("Invalid email or password")
            if not user.active:
                logger.warning(f"Login attempt with inactive user: {data.email}")
                raise Unauthorized("Account is not active")
            
            if not user.check_password(data.password):
                logger.warning(f"Login attempt with incorrect password: {data.email}")
                raise Unauthorized("Invalid email or password")
            if not user.tenants:
                logger.error(f"User {user.email} has no associated tenants")
                raise InternalServerError("User account configuration error")
            
            primary_tenant = user.tenants[0]
            token_data = {
                "sub": user.email,
                "user_id": user.id,
                "tenant_id": primary_tenant.id,
                "is_admin": user.is_admin,
                "iat": datetime.utcnow(),
                "exp": datetime.utcnow() + timedelta(hours=1)
            }
            
            token = create_access_token(data=token_data)
            
            logger.info(f"User successfully authenticated: {user.email}")
            
            return {
                "access_token": token,
                "token_type": "bearer",
                "user_id": user.id,
                "email": user.email,
                "first_name": user.first_name,
                "last_name": user.last_name
            }
            
        except (Unauthorized, BadRequest):
            raise
        except Exception:
            raise
    
    @staticmethod
    def forgot_password(email: str, session: Session) -> Dict[str, Any]:
        try:
            # Validate input
            if not email or not email.strip():
                raise BadRequest("Email is required")
            
            email = email.lower().strip()
            
            # Find user by email
            user = session.query(User).filter(User.email == email).first()
            
            if not user:
                logger.warning(f"Password reset attempt for non-existent email: {email}")
                raise NotFound("Email not found")
            if not user.active:
                logger.warning(f"Password reset attempt for inactive user: {email}")
                raise BadRequest("Account is not active")
            
            # Generate reset token (valid for 10 minutes)
            reset_token_data = {
                "sub": user.email,
                "user_id": user.id,
                "type": "password_reset",
                "iat": datetime.utcnow(),
                "exp": datetime.utcnow() + timedelta(minutes=10)
            }
            
            reset_token = create_access_token(data=reset_token_data, expires_minutes=10)
            
            logger.info(f"Password reset token generated for: {email}")
            
            return {
                "message": "Reset token generated successfully",
                "reset_token": reset_token,
                "expires_in": "10 minutes"
            }
            
        except (NotFound, BadRequest):
            raise
        except Exception:
            raise
    
    @staticmethod
    def reset_password(token: str, new_password: str, session: Session) -> Dict[str, Any]:
        try:
            if not token or not token.strip():
                raise BadRequest("Reset token is required")
            
            if not new_password or len(new_password) < 6:
                raise BadRequest("New password must be at least 6 characters long")
            
            try:
                payload = decode_token(token)
            except Exception as e:
                logger.warning(f"Invalid reset token used: {str(e)}")
                raise NotFound("Invalid or expired token")
            
            if payload.get("type") != "password_reset":
                logger.warning("Invalid token type for password reset")
                raise NotFound("Invalid token type")
            
            # Find user by email from token
            user_email = payload.get("sub")
            if not user_email:
                logger.warning("No email found in reset token")
                raise NotFound("Invalid token")
            
            user = session.query(User).filter(User.email == user_email).first()
            if not user:
                logger.warning(f"Password reset attempt for non-existent user: {user_email}")
                raise NotFound("Invalid or expired token")
            
            # Check if user is active
            if not user.active:
                logger.warning(f"Password reset attempt for inactive user: {user_email}")
                raise BadRequest("Account is not active")
            
            # Update password
            user.password = new_password
            session.commit()
            
            logger.info(f"Password successfully reset for user: {user_email}")
            
            return {
                "message": "Password reset successful"
            }
            
        except (BadRequest, NotFound):
            session.rollback()
            raise
        except Exception:
            session.rollback()
            raise


# Wrapper functions for backward compatibility
def signup_user(data: SignupRequest, session: Session) -> Dict[str, Any]:
    """Wrapper function for backward compatibility"""
    return AuthController.signup_user(data, session)


def login_user(data: LoginRequest, session: Session) -> Dict[str, Any]:
    """Wrapper function for backward compatibility"""
    return AuthController.login_user(data, session)


def forgot_password(email: str, session: Session) -> Dict[str, Any]:
    """Wrapper function for backward compatibility"""
    return AuthController.forgot_password(email, session)


def reset_password(token: str, new_password: str, session: Session) -> Dict[str, Any]:
    """Wrapper function for backward compatibility"""
    return AuthController.reset_password(token, new_password, session)