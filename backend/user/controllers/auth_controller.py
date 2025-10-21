import logging
import secrets
from datetime import timedelta
from typing import Dict, Any
from sqlalchemy.orm import Session
from werkzeug.exceptions import (
    BadRequest,
    InternalServerError,
)
from sqlalchemy.exc import IntegrityError

from flask import session as flask_session, current_app
from ..models.user import User
from ..models.tenant import Tenant
from ..models.group import Group, Groups
from ..schema.auth import (
    LoginRequest,
    SignupRequest,
    ResetPasswordRequest,
    OtpRequest,
    SwitchAccount,
    Pagination,
    GroupSchema,
    UpdateGroupRole,
)
from backend.utilities.token import create_user_access_token, decode_token
from ..tasks.email.email_tasks import (
    send_welcome_email_task,
    send_verification_email_task,
    send_password_reset_email_task,
    send_login_notification_task,
)
from ..tasks.email.email_tasks import (
    send_invite_email_task,
    send_tenant_info_email_task,
)
from flask import g
import json
from backend.utilities.exceptions import CustomException
from ..schema.profile import Profile, ProfileSchema
from ..schema.auth import InviteUser

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# TODO: Haseeb -> Remove all try except blocks and BadRequest etc exception  use CustomException class for raising exceptions


class AuthController:
    @staticmethod
    def signup_user(data: SignupRequest, session: Session) -> Dict[str, Any]:
        try:
            # existing_user = session.query(User).filter(User.email == data.email).first()
            # if existing_user:
            #     logger.warning(
            #         f"Registration attempt with existing email: {data.email}"
            #     )
            #     raise Conflict("Email already registered")

            if not data.email or not data.password:
                raise BadRequest("Email and password are required")
            invite = None
            if data.token:
                invite_data = current_app.redis.get(f"{data.token}")
                if invite_data:
                    invite = json.loads(invite_data)
            new_user = User(
                email=invite["email"] if invite else data.email,
                password=data.password,
                first_name=data.first_name,
                last_name=data.last_name,
                phone_number=data.phone_number,
                active=True,
            )
            session.add(new_user)
            session.flush()
            if invite:
                session.add(
                    Group(
                        user_id=new_user.id,
                        tenant_id=invite["tenant_id"],
                        group=Groups(invite["role"]),
                        is_active=True,
                    )
                )
                current_app.redis.delete(f"{data.token}")
                session.commit()
                send_welcome_email_task.delay(email=new_user.email)
                return {"details": "Account created and joined team"}, 201

            new_tenant = Tenant(user_id=new_user.id, name=str(new_user.id))
            session.add(new_tenant)
            session.flush()

            user_group = Group(
                user_id=new_user.id,
                tenant_id=new_tenant.id,
                group=Groups.ADMIN,
                is_active=True,
            )
            session.add(user_group)
            session.commit()
            logger.info(
                f"User successfully registered: {new_user.email} (ID: {new_user.id})"
            )
            send_welcome_email_task.delay(email=new_user.email)
            return {
                "details": "Registration successful",
                "user_id": new_user.id,
                "tenant_id": new_tenant.id,
                "group": user_group.group.value,
                "email": new_user.email,
            }

        except Exception as e:
            session.rollback()
            logger.error(f"Signup error: {str(e)}")
            raise

    @staticmethod
    def login_user(data: LoginRequest, session: Session) -> Dict[str, Any]:
        user = (
            session.query(User).filter(User.email == data.email.lower().strip()).first()
        )

        if not user:
            logger.warning(f"Login attempt with non-existent email: {data.email}")
            raise CustomException("Invalid email or password", 400)
        if not user.active:
            logger.warning(f"Login attempt with inactive user: {data.email}")
            raise CustomException("Account is not active", 400)

        if not user.check_password(data.password):
            logger.warning(f"Login attempt with incorrect password: {data.email}")
            raise CustomException("Invalid email or password", 400)
        if not user.tenant:
            logger.error(f"User {user.email} has no associated tenants")
            raise CustomException(f"User {user.email} has no associated tenants", 400)
        verification_code = secrets.randbelow(900000) + 100000  # 6-digit code

        # Store verification code in Redis with user ID and temporary token data

        flask_session["pending_2fa_user"] = user.id
        logger.info(f"Set pending_2fa_user in session: {user.id}")
        logger.info(f"Session data after setting: {dict(flask_session)}")

        # Alternative: Store user ID in Redis for cross-origin compatibility
        session_key = f"session_user:{user.id}"
        current_app.redis.setex(session_key, timedelta(minutes=10), user.id)

        # Set expiry for 10 minutes (adjust as needed)
        current_app.redis.setex(
            verification_code,
            timedelta(minutes=10),
            user.id,
        )
        send_verification_email_task.delay(
            email=user.email, verification_code=verification_code
        )
        return {
            "message": "Verification code sent to your email",
            "user_id": user.id,
            "expires_in": 600,  # 10 minutes in seconds
        }

    @staticmethod
    def verify_2fa_code(otp: str, session: Session) -> Dict[str, Any]:
        stored_data = current_app.redis.get(otp)
        if stored_data:
            user_id = stored_data.decode("utf-8")
        else:
            raise CustomException("Verification code expired or invalid", 400)

        user = session.query(User).get(user_id)
        if not user:
            raise CustomException("User no longer exists", 400)
        if not user.active:
            raise CustomException("User account is not active", 400)

        token = create_user_access_token(user)
        current_app.redis.delete(otp)
        send_login_notification_task.delay(email=user.email)
        return {
            "token": token,
        }

    @staticmethod
    def forgot_password(email: str, session: Session) -> Dict[str, Any]:
        user = session.query(User).filter(User.email == email).first()
        cooldown_key = f"pw_reset:cooldown:{email}"
        count_key = f"pw_reset:count:{email}"
        if current_app.redis.exists(cooldown_key):
            logger.warning(f"Password reset cooldown active for: {email}")
            raise CustomException(
                "Please wait 1 minutes, OPT already send to you", status_code=400
            )

        attempts = current_app.redis.incr(count_key)
        if attempts == 1:  # First attempt - set 24h TTL
            current_app.redis.expire(count_key, 86400)  # 24 hours
        elif attempts > 5:
            logger.warning(f"Daily password reset limit reached for: {email}")
            raise CustomException(
                "You've exceeded the maximum password reset attempts for today",
                status_code=400,
            )
        if not user:
            logger.warning(f"Password reset attempt for non-existent email: {email}")
            raise CustomException("Email not found", status_code=400)
        if not user.active:
            logger.warning(f"Password reset attempt for inactive user: {email}")
            raise CustomException("Account is not active", status_code=400)

        old_code = current_app.redis.get(f"pw_reset_email_map:{email}")
        if old_code:
            current_app.redis.delete(f"password_reset:{old_code.decode()}")

        verification_code = secrets.randbelow(900000) + 100000
        redis_key = f"password_reset:{verification_code}"
        current_app.redis.setex(redis_key, timedelta(minutes=30), user.id)
        # 2. NEW: email→code mapping (for cleanup)
        current_app.redis.setex(
            f"pw_reset_email_map:{email}", timedelta(minutes=30), verification_code
        )

        send_password_reset_email_task.delay(
            email=user.email,
            verification_code=verification_code,
            user_name=user.first_name,
        )
        current_app.redis.setex(cooldown_key, 60, "1")
        logger.info(f"Password reset verification email sent to: {email}")
        return {"detail": "Please check your email for the verification code"}

    @staticmethod
    def verify_reset_code(
        email: str, verification_code: str, session: Session
    ) -> Dict[str, Any]:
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
            decode_token(reset_token.decode("utf-8"))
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
    def fetch_reset_password_otp(otp: str, session: Session) -> str:
        redis_key = f"password_reset:{otp}"
        user_id = current_app.redis.get(redis_key)
        if not user_id:
            logger.warning("Invalid or expired verification code for password reset")
            raise CustomException("Invalid or expired verification code", 400)
        return user_id, redis_key

    @staticmethod
    def reset_password(
        verification_code: str, new_password: str, session: Session
    ) -> Dict[str, Any]:
        try:
            # Get reset token from Redis using verification code
            user_id, redis_key = AuthController.fetch_reset_password_otp(
                verification_code, session
            )

            # Find user
            user = (
                session.query(User).filter(User.id == user_id.decode("utf-8")).first()
            )

            # Check if user is active
            if not user.active:
                logger.warning(
                    f"Password reset attempt for inactive user: {user.email}"
                )
                current_app.redis.delete(redis_key)
                raise BadRequest("Account is not active")

            # Update password
            user.password = new_password
            session.commit()

            # Remove the verification code from Redis (one-time use)
            current_app.redis.delete(redis_key)

            logger.info(f"Password successfully reset for user: {user.email}")

            return {"message": "Password reset successful"}
        except CustomException as e:
            session.rollback()
            raise e
        except BadRequest:
            session.rollback()
            raise
        except Exception as e:
            session.rollback()
            logger.error(f"Error in reset_password: {str(e)}")
            raise InternalServerError("Failed to reset password")

    @staticmethod
    def fetch_user_by_id(user_id: int, session: Session) -> Dict[str, Any] | None:
        return session.query(User).filter(User.id == user_id).first()

    @staticmethod
    def verify_reset_password_otp(verification_code: str, session: Session) -> str:
        user_id, _ = AuthController.fetch_reset_password_otp(verification_code, session)
        if user_id:
            return "Otp is valid"
        else:
            raise CustomException("Invalid or expired verification code", 400)

    def fetch_group(group_id: str, user_id: int, session: Session) -> Dict[str, Any]:
        return (
            session.query(Group)
            .filter(Group.id == group_id, Group.user_id == user_id)
            .first_or_404()
        )

    @staticmethod
    def switch_account(group_id: str, session: Session) -> Dict[str, Any]:
        group = AuthController.fetch_group(
            group_id=group_id, user_id=g.user.id, session=session
        )
        token = create_user_access_token(g.user, tenant_id=group.tenant_id)
        return {"token": token}

    @staticmethod
    def get_account_members(
        page,
        per_page,
        session: Session,
    ) -> Dict[str, Any]:
        queryset = session.query(Group).filter(Group.tenant_id == g.tenant.id)
        data = paginate_queryset(queryset, page, per_page)
        data["items"] = serialize_queryset(data["items"], GroupSchema)
        return data

    @staticmethod
    def get_account_roles(
        page,
        per_page,
        session: Session,
    ) -> Dict[str, Any]:
        queryset = session.query(Group).filter(Group.user_id == g.user.id)
        data = paginate_queryset(queryset, page, per_page)
        data["items"] = serialize_queryset(data["items"], GroupSchema)
        return data

    @staticmethod
    def update_group_role(
        group_id: str, role: Groups, session: Session
    ) -> Dict[str, Any]:
        group = (
            session.query(Group)
            .filter(Group.id == group_id, Group.tenant_id == g.tenant.id)
            .first_or_404()
        )
        if group.user.id == g.user.id:
            raise CustomException("You cannot update your own role", 400)
        elif role.value == Groups.ADMIN.value:
            raise CustomException("You cannot update a person to admin role", 400)
        elif role.value == Groups.PARTNER.value and g.group.group != Groups.ADMIN:
            raise CustomException("You cannot update a person to partner role", 400)
        elif (
            role.value == Groups.ADVISOR.value
            and g.group.group.value == Groups.ADVISOR.value
        ):
            raise CustomException("You cannot update a person to advisor role", 400)
        elif role.value == group.group.value:
            raise CustomException("You cannot update a person to same role", 400)
        group.group = role
        session.commit()
        return {"message": "Group role updated successfully"}

    @staticmethod
    def delete_group(group_id: str, session: Session):
        print("hello")
        group = (
            session.query(Group)
            .filter(Group.id == group_id, Group.tenant_id == g.tenant.id)
            .first()
        )
        if not group:
            group = (
                session.query(Group)
                .filter(Group.id == group_id, Group.user_id == g.user.id)
                .first_or_404()
            )

        if group.group.value == Groups.ADMIN.value:
            raise CustomException("Admin role cannot be deleted", 400)
        if bool(g.user.id != group.user_id):
            if (
                group.group.value == Groups.PARTNER.value
                and g.group.group != Groups.ADMIN
            ):
                raise CustomException("You cannot delete a person on partner role", 400)
            elif (
                group.group.value == Groups.ADVISOR.value
                and g.group.group.value == Groups.ADVISOR.value
            ):
                raise CustomException("You cannot delete a person on advisor role", 400)
        session.delete(group)
        session.commit()
        return {"message": "Group role deleted successfully"}

    @staticmethod
    def invite_user(data: InviteUser, session: Session):
        try:
            # Need to check if user is SUPERADMIN (is)
            user = session.query(User).filter(User.email == data.email.lower()).first()
            if data.role == Groups.ADMIN:
                # Admins can assign any role except ADMIN (only owner can assign ADMIN)
                raise CustomException("There can only be one ADMIN per tenant", 403)

            if user:
                existing_group = (
                    session.query(Group)
                    .filter(
                        Group.user_id == user.id,
                        Group.tenant_id == data.tenant_id,
                        Group.is_active,  # noqa
                    )
                    .first()
                )
                if existing_group:
                    raise CustomException(
                        f"User is already a {existing_group.group.value} of this tenant",
                        400,
                    )

                new_group = Group(
                    user_id=user.id,
                    tenant_id=data.tenant_id,
                    group=data.role,
                    is_active=True,
                )
                session.add(new_group)
                session.commit()

                logger.info(
                    f"Existing user {user.email} added to tenant {data.tenant_id} with role {data.role.value}"
                )
                send_tenant_info_email_task.delay(
                    email=data.email, role=data.role.value, tenant_id=data.tenant_id
                )
                return {"message": "User has been added to tenant"}

            else:
                logger.info(
                    f"Invitation created for new user {data.email} to tenant {data.tenant_id} with role {data.role.value}"
                )
                token = secrets.token_urlsafe(32)
                invitation_data = json.dumps(
                    {
                        "email": data.email,
                        "tenant_id": data.tenant_id,
                        "role": data.role.value,
                    }
                )
                current_app.redis.setex(token, timedelta(days=1), invitation_data)
                send_invite_email_task.delay(
                    email=data.email, role=data.role, inviter=g.user, token=token
                )
                return {"message": "Invite has been sent to user via email"}

        except CustomException as e:
            session.rollback()
            logger.error(f"Error inviting user: {str(e)}")
            raise e

    @staticmethod
    def update_profile(data: ProfileSchema, session: Session):
        try:
            user = g.user
            user.raise_if_user_inactive()
            update_data = data.model_dump(exclude_unset=True, exclude_none=True)
            for field, value in update_data.items():
                if hasattr(user, field):
                    setattr(user, field, value)

            session.commit()

            return Profile.model_validate(g.user).model_dump()
        except IntegrityError:
            session.rollback()
            raise CustomException("User email already exists", 400)


# Wrapper functions for backward compatibility
def signup_user(data: SignupRequest, session: Session) -> Dict[str, Any]:
    return AuthController.signup_user(data, session)


def login_user(data: LoginRequest, session: Session) -> Dict[str, Any]:
    return AuthController.login_user(data, session)


def forgot_password(email: str, session: Session) -> Dict[str, Any]:
    return AuthController.forgot_password(email, session)


def verify_reset_code(
    email: str, verification_code: str, session: Session
) -> Dict[str, Any]:
    return AuthController.verify_reset_code(email, verification_code, session)


def reset_password(data: ResetPasswordRequest, session: Session) -> Dict[str, Any]:
    return AuthController.reset_password(data.verification_code, data.password, session)


def fetch_user_by_id(user_id: int, session: Session) -> Dict[str, Any]:
    return AuthController.fetch_user_by_id(user_id, session)


def verify_reset_password_otp(data: OtpRequest, session: Session) -> Dict[str, Any]:
    return AuthController.verify_reset_password_otp(data.otp, session)


def verify_2fa(data: OtpRequest, session: Session):
    return AuthController.verify_2fa_code(otp=data.otp, session=session)


def switch_account(data: SwitchAccount, session: Session):
    return AuthController.switch_account(data.group_id, session)


def get_account_members(page, per_page, session: Session):
    return AuthController.get_account_members(page, per_page, session)


def delete_group(data: SwitchAccount, session: Session):
    return AuthController.delete_group(data.group_id, session)


def update_group_role(data: UpdateGroupRole, session: Session):
    return AuthController.update_group_role(data.group_id, data.group, session)


def get_account_roles(page, per_page, session: Session):
    return AuthController.get_account_roles(page, per_page, session)


def serialize_queryset(queryset, serializer):
    return [serializer.from_orm(group).dict() for group in queryset]


def paginate_queryset(queryset, page=1, per_page=10):
    data = Pagination(page=page, per_page=per_page)
    paginated_groups = queryset.paginate(page=data.page, per_page=data.per_page)
    return {
        "items": paginated_groups.items,
        "total": paginated_groups.total,
        "page": paginated_groups.page,
        "pages": paginated_groups.pages,
        "per_page": paginated_groups.per_page,
    }


def invite_user(data: InviteUser, session: Session):
    return AuthController.invite_user(data, session)
