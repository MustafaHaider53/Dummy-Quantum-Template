import logging
import secrets
import json
from datetime import timedelta
from flask import g, current_app
from sqlalchemy.orm import Session
from ..models.user import User
from ..models.group import Group, Groups
from ..schema.profile import ProfileSchema, InviteUser, Profile
from backend.utilities.exceptions import CustomException
from ..tasks.email.email_tasks import (
    send_invite_email_task,
    send_tenant_info_email_task,
)
from sqlalchemy.exc import IntegrityError

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class ProfileController:
    @staticmethod
    def get_profile():
        data = Profile.model_validate(g.user).model_dump()
        # sets the tenant user is currently logged in from
        data["tenant_id"] = g.tenant.id
        return data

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


def getprofile():
    return ProfileController.get_profile()


def updateprofile(data: ProfileSchema, session: Session):
    return ProfileController.update_profile(data=data, session=session)


def invite_user(data: InviteUser, session: Session):
    return ProfileController.invite_user(data, session)
