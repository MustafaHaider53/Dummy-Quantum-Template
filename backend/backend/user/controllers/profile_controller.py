import logging

from flask import current_app
from flask import g
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from backend.budget.models.basiq_user import BasiqUser
from backend.budget.services.basiq_intgration import BasiqIntegration
from backend.utilities.exceptions import CustomException
from ..schema.profile import ProfileSchema, Profile

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class ProfileController:
    @staticmethod
    def get_profile():
        data = Profile.model_validate(g.tenant.user).model_dump()
        # sets the tenant user is currently logged in from
        data["tenant_id"] = g.tenant.id
        data["role"] = g.group.group.value
        data["trial_used"] = g.tenant.trial_used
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


def getprofile():
    return ProfileController.get_profile()


def update_password(session, user, password, old_password):
    # user = session.get(User, user_id)
    if not user.check_password(old_password):
        raise CustomException("Invalid Old Password", 400)
    elif old_password == password:
        raise CustomException(
            "New Password cannot be the same as the old password", 400
        )
    user.password = password
    session.commit()


def updateprofile(data: ProfileSchema, session: Session):
    if data.phone_number:
        basiq_user = BasiqUser.query.filter_by(user_id=g.user.id).first()
        if basiq_user:
            basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
            access_token = basiq.generate_access_token()
            basiq.update_user(
                data.phone_number, access_token, basiq_user_id=basiq_user.basiq_user_id
            )

    return ProfileController.update_profile(data=data, session=session)
