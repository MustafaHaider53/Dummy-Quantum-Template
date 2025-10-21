import logging
import secrets
import json
from datetime import timedelta
from flask import g, jsonify, current_app
from sqlalchemy.orm import Session
from ..models.user import User
from ..models.tenant import Tenant
from ..models.group import Group, Groups
from ..schema.profile import ProfileSchema, InviteUser
from ..utilities.exceptions import CustomException
from ..tasks.email.email_tasks import (
    send_invite_email_task,
    send_tenant_info_email_task,
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class ProfileController:
    # @staticmethod
    # def _get_current_user(session: Session) -> User:
    #     return session.query(User).filter(User.id == g.user_id).first()

    @staticmethod
    def get_profile(session: Session):
        # Removed since We're already setting the user in g object in login_required middleware

        # user = ProfileController._get_current_user(session=session)
        return {
            "username": g.user.first_name,
            "email": g.user.email,
            "tenant_id": g.tenant_id,
        }

    @staticmethod
    def update_profile(data: ProfileSchema, session: Session):
        user = ProfileController._get_current_user(session=session)
        user.raise_if_user_inactvie()
        update_data = data.model_dump(exclude_unset=True, exclude_none=True)

        if not update_data:
            raise CustomException(
                "Please provide at least one field to update. Valid fields: first_name, email, password",
                400,
            )

        if "password" in update_data:
            password_value = update_data.pop("password", None)
            if password_value:
                user.password = password_value

        for field, value in update_data.items():
            if hasattr(user, field):
                setattr(user, field, value)

        session.commit()

        return jsonify({"detail": "Profile has been updated"})

    @staticmethod
    def invite_user(data: InviteUser, current_user_id: str, session: Session):
        try:
            tenant = session.query(Tenant).filter(Tenant.id == data.tenant_id).first()
            if not tenant:
                raise CustomException("Tenant not found", 404)
            is_tenant_owner = tenant.owner_id == current_user_id

            current_user_group = (
                session.query(Group)
                .filter(
                    Group.user_id == current_user_id,
                    Group.tenant_id == data.tenant_id,
                    Group.is_active == True,  # noqa
                )
                .first()
            )
            if not current_user_group:
                raise CustomException(
                    "You are not authorized to invite users to this tenant", 403
                )

            existing_user = (
                session.query(User).filter(User.email == data.email.lower()).first()
            )
            user_exists = existing_user is not None

            if user_exists:
                existing_group = (
                    session.query(Group)
                    .filter(
                        Group.user_id == existing_user.id,
                        Group.tenant_id == data.tenant_id,
                        Group.is_active == True,  # noqa
                    )
                    .first()
                )
                if existing_group:
                    raise CustomException(
                        f"User is already a {existing_group.group.value} of this tenant",
                        400,
                    )
                if not is_tenant_owner:
                    if current_user_group.group == Groups.PARTNER:
                        if data.role not in [Groups.ADVISOR]:
                            raise CustomException(
                                "PARTNER only assign ADVISOR role", 403
                            )
                    elif current_user_group.group == Groups.ADMIN:
                        # Admins can assign any role except ADMIN (only owner can assign ADMIN)
                        if data.role == Groups.ADMIN:
                            raise CustomException(
                                "Only tenant owner can assign ADMIN role", 403
                            )

            if user_exists:
                new_group = Group(
                    user_id=existing_user.id,
                    tenant_id=data.tenant_id,
                    group=data.role,
                    is_active=True,
                )
                session.add(new_group)
                session.commit()

                logger.info(
                    f"Existing user {existing_user.email} added to tenant {data.tenant_id} with role {data.role.value}"
                )
                send_tenant_info_email_task(
                    email=data.email,
                    role=data.role.value,
                    tenant_id=data.tenant_id,
                    current_app=current_app,
                )
                return "User has been added to tenant"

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

                inviter = session.query(User).filter(User.id == current_user_id).first()
                send_invite_email_task(
                    email=data.email,
                    role=data.role,
                    inviter=inviter,
                    token=token,
                    current_app=current_app,
                )
                return "Invite has been sent to user via email"

        except CustomException as e:
            session.rollback()
            logger.error(f"Error inviting user: {str(e)}")
            raise e


def getprofile(session: Session):
    return ProfileController.get_profile(session)


def updateprofile(data: ProfileSchema, session: Session):
    return ProfileController.update_profile(data=data, session=session)


def invite_user(data: InviteUser, current_user_id: str, session: Session):
    return ProfileController.invite_user(data, current_user_id, session)
