import logging
from flask import g,jsonify
from sqlalchemy.orm import Session
from ..models.user import User
from ..schema.profile import ProfileSchema,ProfileResponeSchema
from ..utilities.exceptions import CustomException
class ProfileController:
    @staticmethod
    def _get_current_user(session: Session) -> User:
        return session.query(User).filter(User.id == g.user_id).first()

    @staticmethod
    def get_profile(session: Session):
        user = ProfileController._get_current_user(session=session)
        return {
            'username' : user.first_name,
            'email': user.email,
            'tenant_id': [tenant.id for tenant in user.tenants]
        }

    @staticmethod
    def update_profile(data: ProfileSchema,session: Session):
        user = ProfileController._get_current_user(session=session)
        user.raise_if_user_inactvie()
        update_data = data.model_dump(exclude_unset=True, exclude_none=True)

        if 'password' in update_data:
            password_value = update_data.pop('password', None)
            if password_value:
                user.password = password_value

        for field,value in update_data.items():
            if hasattr(user, field):
                setattr(user, field, value)

        
        session.commit()

        return jsonify({
            'detail': 'Profile has been updated'
        })

def getprofile(session: Session):
    return ProfileController.get_profile(session)
def updateprofile(data: ProfileSchema, session: Session):
    return ProfileController.update_profile(data=data, session=session)        