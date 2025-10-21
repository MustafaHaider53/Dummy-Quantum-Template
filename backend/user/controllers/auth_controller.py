# backend/user/controllers/auth_controller.py
import logging
import secrets

from datetime import timedelta, datetime as dt, UTC
from typing import Dict, Any
from sqlalchemy.orm import Session
from werkzeug.exceptions import Conflict, BadRequest, Unauthorized, NotFound, InternalServerError
from flask import session as flask_session
from ..models.user import User
from ..models.tenant import Tenant
from ..models.group import Group, Groups
from ..schema.auth import LoginRequest, SignupRequest, InviteUser
from ..utilities.token import create_access_token, decode_token
from ..extensions import db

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
            
        except Exception:
            session.rollback()
            raise
    
    @staticmethod
    def login_user(data: LoginRequest, session: Session) -> Dict[str, Any]:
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
            "user_id": user.id,
            "tenant_id": primary_tenant.id,
            "is_admin": user.is_admin,
            "iat": dt.now(UTC),
            "exp": dt.now(UTC) + timedelta(hours=1)
        }
        
        token = create_access_token(data=token_data)
        
        logger.info(f"User successfully authenticated: {user.email}")
        
        
        flask_session['user_id'] = user.id
        flask_session['access_token'] = token
        flask_session.permanent = True
        
        return {
            "access_token": token,
            "token_type": "bearer",
            "user_id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name
        }

    @staticmethod
    def forgot_password(email: str, session: Session) -> Dict[str, Any]:
        # Find user by email
        user = session.query(User).filter(User.email == email).first()

        if not user:
            logger.warning(f"Password reset attempt for non-existent email: {email}")
            raise BadRequest("Email not found")
        if not user.active:
            logger.warning(f"Password reset attempt for inactive user: {email}")
            raise BadRequest("Account is not active")
        
        # TODO: Haseeb -> Junaid add logic to handle background tasks 
        # TODO: Haseeb -> Junaid start sending emails once sendgrid is integrated
        # Generate reset token (valid for 10 minutes)
        # reset_token_data = {
        #     "sub": user.email,
        #     "user_id": user.id,
        #     "type": "password_reset",
        #     "iat": dt.now(datetime.UTC),
        #     "exp": dt.now(datetime.UTC) + timedelta(minutes=10)
        # }
        # reset_token = create_access_token(data=reset_token_data, expires_minutes=10)
        
        logger.info(f"Password reset token generated for: {email}")
        
        return {"detail": "Reset password email has been sent successfully",}
            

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
    
    @staticmethod
    def fetch_user_by_id(user_id: int, session: Session) -> Dict[str, Any] | None:
        return session.query(User).filter(User.id == user_id).first()
    # @staticmethod
    # def invite_user(data: InviteUser, current_user_id: str, session: Session) -> InviteUserResponse:
    #     """
    #     Invite a user to a tenant with specified role
    #     """
    #     try:
    #         # Check if current user has access to the specified tenant
    #         current_user_group = session.query(Group).filter(
    #             Group.user_id == current_user_id,
    #             Group.tenant_id == data.tenant_id,
    #             Group.is_active == True
    #         ).first()

            
    #         if not current_user_group:
    #             raise Unauthorized("You don't have access to this tenant")
            
    #         # Only ADMIN and MANAGER can invite users
    #         if current_user_group.group not in [Groups.ADMIN, Groups.MANAGER]:
    #             raise Unauthorized("Insufficient permissions to invite users")
            
    #         # Check if the email already exists
    #         existing_user = session.query(User).filter(User.email == data.email.lower()).first()
    #         user_exists = existing_user is not None
            
    #         if user_exists:
    #             # Check if user is already a member of this tenant
    #             existing_group = session.query(Group).filter(
    #                 Group.user_id == existing_user.id,
    #                 Group.tenant_id == data.tenant_id,
    #                 Group.is_active == True
    #             ).first()
                
    #             if existing_group:
    #                 raise Conflict("User is already a member of this tenant")
                
    #             # User exists but not in this tenant - add them
    #             new_group = Group(
    #                 user_id=existing_user.id,
    #                 tenant_id=data.tenant_id,
    #                 group=data.role,
    #                 is_active=True
    #             )
    #             session.add(new_group)
    #             session.commit()
                
    #             logger.info(f"Existing user {existing_user.email} added to tenant {data.tenant_id} with role {data.role.value}")
                
    #             return InviteUserResponse(
    #                 message="User added to tenant successfully",
    #                 user_exists=True,
    #                 user_id=existing_user.id,
    #                 tenant_id=data.tenant_id,
    #                 role=data.role.value,
    #                 email=existing_user.email
    #             )
    #         else:
    #             # User doesn't exist - create invitation
    #             # TODO: Implement invitation token generation and email sending
    #             # For now, just return the invitation details
                
    #             logger.info(f"Invitation created for new user {data.email} to tenant {data.tenant_id} with role {data.role.value}")
                
    #             return InviteUserResponse(
    #                 message="Invitation sent successfully",
    #                 user_exists=False,
    #                 user_id=None,
    #                 tenant_id=data.tenant_id,
    #                 role=data.role.value,
    #                 email=data.email
    #             )
                
    #     except (Unauthorized, Conflict):
    #         session.rollback()
    #         raise
    #     except Exception as e:
    #         session.rollback()
    #         logger.error(f"Error inviting user: {str(e)}")
    #         raise InternalServerError("Failed to process invitation")

# Wrapper functions for backward compatibility
def signup_user(data: SignupRequest, session: Session) -> Dict[str, Any]:
    return AuthController.signup_user(data, session)


def login_user(data: LoginRequest, session: Session) -> Dict[str, Any]:
    return AuthController.login_user(data, session)


def forgot_password(email: str, session: Session) -> Dict[str, Any]:
    return AuthController.forgot_password(email, session)


def reset_password(token: str, new_password: str, session: Session) -> Dict[str, Any]:
    return AuthController.reset_password(token, new_password, session)

def fetch_user_by_id(user_id: int, session: Session) -> Dict[str, Any]:
    return AuthController.fetch_user_by_id(user_id, session)

def invite_user(data: InviteUser, current_user_id: str, session: Session):
    return AuthController.invite_user(data, current_user_id, session)