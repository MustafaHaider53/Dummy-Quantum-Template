import logging
import secrets
from datetime import timedelta, datetime as dt, UTC
from typing import Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from werkzeug.exceptions import Conflict, BadRequest, Unauthorized, NotFound, InternalServerError
from flask import request, session as flask_session, current_app
from ..models.user import User
from ..models.tenant import Tenant
from ..models.group import Group, Groups
from ..schema.auth import LoginRequest, SignupRequest, InviteUser
from ..utilities.token import create_access_token, decode_token
from ..tasks.email import invite_email, verify_forgot, welcome_user,user_login
import json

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
            invite = None
            if data.token:
                invite_data = current_app.redis.get(f"{data.token}")
                if invite_data:
                    invite = json.loads(invite_data)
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
            if invite:
                session.add(Group(
                    user_id=new_user.id,
                    tenant_id=invite['tenant_id'],
                    group=Groups(invite['role']),
                    is_active=True
                ))
                current_app.redis.delete(f"{data.token}")
                session.commit()
                welcome_user.send_welcome_email(email=new_user.email)
                return {"details": "Account created and joined team"}, 201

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
            welcome_user.send_welcome_email(email=new_user.email)
            return {
                "details": "Registration successful",
                "user_id": new_user.id,
                "tenant_id": new_tenant.id,
                "group": user_group.group.value,
                "email": new_user.email
            }

        except Exception as e:
            session.rollback()
            logger.error(f"Signup error: {str(e)}")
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

        user_login.send_login_email(
            email=data.email
        )
        
        return {
            "access_token": token,
            "token_type": "bearer",
            "user_id": user.id,
            "email": user.email,
        }

    @staticmethod
    def forgot_password(email: str, session: Session) -> Dict[str, Any]:

        # Find user by email
        user = session.query(User).filter(User.email == email.lower().strip()).first()

        if not user:
            logger.warning(f"Password reset attempt for non-existent email: {email}")
            raise BadRequest("Email not found")
        if not user.active:
            logger.warning(f"Password reset attempt for inactive user: {email}")
            raise BadRequest("Account is not active")
        
        # Generate reset token (without verified flag since we don't store it in DB)
        reset_token_payload = {
            "sub": user.email,
            "type": "password_reset",
            "user_id": user.id,
            "iat": dt.now(UTC),
            "exp": dt.now(UTC) + timedelta(minutes=30)  # 30 minute expiry
        }
        
        reset_token = create_access_token(data=reset_token_payload)
        
        # Generate a unique verification code (6 digits)
        verification_code = secrets.randbelow(900000) + 100000  # 6-digit code
        
        # Store verification code in Redis with expiry (30 minutes)
        redis_key = f"password_reset:{user.email}:{verification_code}"
        current_app.redis.setex(
            redis_key,
            timedelta(minutes=30),
            reset_token
        )
        
        # Send verification email (without exposing the token)
        verify_forgot.send_password_reset_email_tasks(
            email=user.email,
            verification_code=verification_code,
            user_name=user.first_name
        )
        logger.info(f"Password reset verification email sent to: {email}")
        return {
            "detail": "Please check your email for the verification code"
        }
            


    @staticmethod
    def verify_reset_code(email: str, verification_code: str, session: Session) -> Dict[str, Any]:
        if not email or not verification_code:
            raise BadRequest("Email and verification code are required")
        
        # Check if verification code exists in Redis
        redis_key = f"password_reset:{email.lower().strip()}:{verification_code}"
        reset_token = current_app.redis.get(redis_key)
        
        if not reset_token:
            logger.warning(f"Invalid or expired verification code for email: {email}")
            raise BadRequest("Invalid or expired verification code")
        
        # Decode the token to ensure it's still valid
        try:
            decode_token(reset_token.decode('utf-8'))
        except Exception:
            logger.warning(f"Invalid reset token for email: {email}")
            # Remove the invalid token from Redis
            current_app.redis.delete(redis_key)
            raise BadRequest("Invalid or expired verification code")
        
        # Remove the verification code from Redis (one-time use)
        current_app.redis.delete(redis_key)
        
        logger.info(f"Verification code verified for email: {email}")
        
        return {
            "message": "Verification code verified successfully",
        }
            


    @staticmethod
    def reset_password(email: str, verification_code: str, new_password: str, session: Session) -> Dict[str, Any]:

        try:
            if not email or not verification_code or not new_password:
                raise BadRequest("Email, verification code, and new password are required")
            
            if len(new_password) < 6:
                raise BadRequest("New password must be at least 6 characters long")
            
            # Get reset token from Redis using verification code
            redis_key = f"password_reset:{email.lower().strip()}:{verification_code}"
            reset_token = current_app.redis.get(redis_key)
            
            if not reset_token:
                logger.warning(f"Invalid or expired verification code for password reset: {email}")
                raise BadRequest("Invalid or expired verification code")
            
            # Verify the token
            try:
                payload = decode_token(reset_token.decode('utf-8'))
            except Exception as e:
                logger.warning(f"Invalid reset token for email {email}: {str(e)}")
                current_app.redis.delete(redis_key)
                raise BadRequest("Invalid or expired verification code")
            
            if payload.get("type") != "password_reset":
                logger.warning("Invalid token type for password reset")
                current_app.redis.delete(redis_key)
                raise BadRequest("Invalid verification code")
            
            if payload.get("sub") != email.lower().strip():
                logger.warning(f"Email mismatch in reset token: {email}")
                current_app.redis.delete(redis_key)
                raise BadRequest("Invalid verification code")
            
            # Find user
            user = session.query(User).filter(User.email == email.lower().strip()).first()
            if not user:
                logger.warning(f"Password reset attempt for non-existent user: {email}")
                current_app.redis.delete(redis_key)
                raise BadRequest("Invalid or expired verification code")
            
            # Check if user is active
            if not user.active:
                logger.warning(f"Password reset attempt for inactive user: {email}")
                current_app.redis.delete(redis_key)
                raise BadRequest("Account is not active")
            
            # Update password
            user.password = new_password
            session.commit()
            
            # Remove the verification code from Redis (one-time use)
            current_app.redis.delete(redis_key)
            
            logger.info(f"Password successfully reset for user: {email}")
            
            return {
                "message": "Password reset successful"
            }
            
        except BadRequest:
            session.rollback()
            raise
        except Exception as e:
            session.rollback()
            logger.error(f"Error in reset_password: {str(e)}")
            raise InternalServerError("Failed to reset password")
    

    @staticmethod
    def invite_user(data: InviteUser, current_user_id: str, session: Session):
        """
        Invite a user to a tenant with specified role
        """
        try:

            # 1. Check if current user is owner of the tenant
            tenant = session.query(Tenant).filter(Tenant.id == data.tenant_id).first()
            if not tenant:
                raise NotFound("Tenant not found")
            
            is_tenant_owner = tenant.user_id == current_user_id
            
            # 2. Check if current user has permission to invite users to the tenant
            current_user_group = session.query(Group).filter(
                Group.user_id == current_user_id,
                Group.tenant_id == data.tenant_id,
                Group.is_active == True
            ).first()
            
            if not current_user_group:
                raise Unauthorized("You don't have access to this tenant")
            
            # Only ADMIN, MANAGER, or tenant owner can invite users
            can_invite = (
                is_tenant_owner or 
                current_user_group.group in [Groups.ADMIN, Groups.PARTNER]
            )
            
            if not can_invite:
                raise Unauthorized("Insufficient permissions to invite users")
            
            # 3. Check if the user to be invited is already a member of the tenant
            existing_user = session.query(User).filter(User.email == data.email.lower()).first()
            user_exists = existing_user is not None
            
            if user_exists:
                existing_group = session.query(Group).filter(
                    Group.user_id == existing_user.id,
                    Group.tenant_id == data.tenant_id,
                    Group.is_active == True
                ).first()
                
                if existing_group:
                    raise Conflict(f"User is already a {existing_group.group.value} of this tenant")
            
            if not is_tenant_owner:
                if current_user_group.group == Groups.PARTNER:
                    if data.role not in [Groups.ADVISOR]:
                        raise Unauthorized("Managers can only assign USER or VIEWER roles")
                elif current_user_group.group == Groups.ADMIN:
                    # Admins can assign any role except ADMIN (only owner can assign ADMIN)
                    if data.role == Groups.ADMIN:
                        raise Unauthorized("Only tenant owner can assign ADMIN role")
            if user_exists:
                new_group = Group(
                    user_id=existing_user.id,
                    tenant_id=data.tenant_id,
                    group=data.role,
                    is_active=True
                )
                session.add(new_group)
                session.commit()
                
                logger.info(f"Existing user {existing_user.email} added to tenant {data.tenant_id} with role {data.role.value}")
                invite_email.send_tenant_info_email_tasks(
                    email= data.email,
                    role = data.role.value,
                    tenant_id= data.tenant_id
                )
                return "User has been added to tenant"

            else:
                
                logger.info(f"Invitation created for new user {data.email} to tenant {data.tenant_id} with role {data.role.value}")
                token = secrets.token_urlsafe(32)
                invitation_data = json.dumps({
                    "email": data.email,
                    "tenant_id": data.tenant_id,
                    "role": data.role.value
                })
                current_app.redis.setex(token, timedelta(days=1), invitation_data)

                inviter = session.query(User).filter(User.id == current_user_id).first()

                invite_email.send_invite_email_tasks(
                    email= data.email,
                    role = data.role,
                    inviter = inviter,
                    token=token
                )
                return "Invite has been sent to user via email"
        except (Unauthorized, Conflict, NotFound):
            session.rollback()
            raise
        except Exception as e:
            session.rollback()
            logger.error(f"Error inviting user: {str(e)}")
            raise InternalServerError("Failed to process invitation")

    @staticmethod
    def fetch_user_by_id(user_id: int, session: Session) -> Dict[str, Any] | None:
        return session.query(User).filter(User.id == user_id).first()


# Wrapper functions for backward compatibility
def signup_user(data: SignupRequest, session: Session) -> Dict[str, Any]:
    return AuthController.signup_user(data, session)


def login_user(data: LoginRequest, session: Session) -> Dict[str, Any]:
    return AuthController.login_user(data, session)


def forgot_password(email: str, session: Session) -> Dict[str, Any]:
    return AuthController.forgot_password(email, session)


def verify_reset_code(email: str, verification_code: str, session: Session) -> Dict[str, Any]:
    return AuthController.verify_reset_code(email, verification_code, session)


def reset_password(email: str, verification_code: str, new_password: str, session: Session) -> Dict[str, Any]:
    return AuthController.reset_password(email, verification_code, new_password, session)


def fetch_user_by_id(user_id: int, session: Session) -> Dict[str, Any]:
    return AuthController.fetch_user_by_id(user_id, session)


def invite_user(data: InviteUser, current_user_id: str, session: Session):
    return AuthController.invite_user(data, current_user_id, session)