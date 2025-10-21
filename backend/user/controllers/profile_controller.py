import logging
from sqlalchemy.orm import Session
from ..schema.profile import ProfileSchema, Profile
from flask import g

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class ProfileController:
    @staticmethod
    def get_profile():
        data = Profile.model_validate(g.tenant.user).model_dump()
        # sets the tenant user is currently logged in from
        data["tenant_id"] = g.tenant.id
        data["role"] = g.group.group.value
        return data


def getprofile():
    return ProfileController.get_profile()


def updateprofile(data: ProfileSchema, session: Session):
    return ProfileController.update_profile(data=data, session=session)
