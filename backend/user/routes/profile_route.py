from flask import Blueprint,request
from flask_restx import Resource
from ..extensions import db
from ..utilities.api import CustomAPI

from ..controllers.profile_controller import (
    getprofile,
    updateprofile
)
from ..swagger_models.auth_models import error_model
from ..middleware.auth_middleware import login_required
from ..schema.profile import (
    ProfileSchema,
    ProfileResponeSchema
)
from ..swagger_models.profile_models import (
    profile_ns,
    profile_model,
    profile_response_model
)

# Blueprint setup
profile_bp = Blueprint("profile", __name__, url_prefix="/api/v1/profile")

# API initialization
api = CustomAPI(
    profile_bp,
    title="Profile API",
    version="1.0",
    description="Profile Management Service",
    doc="/docs/",
)

# Register models (corrected assignment)
api.models[profile_model.name] = profile_model
api.models[profile_response_model.name] = profile_response_model

# Add namespace
api.add_namespace(profile_ns)

@profile_ns.route('/')
class ProfileResource(Resource):
    @profile_ns.doc('get_user_profile')
    @login_required
    @profile_ns.response(200, 'Success', profile_response_model)
    @profile_ns.response(404, 'User not found', error_model)
    def get(self):
        """Get current user's profile"""
        return getprofile(session=db.session)
    
    @profile_ns.doc('update_user_profile')
    @login_required
    @profile_ns.expect(profile_model)
    @profile_ns.response(200, 'Profile updated', profile_response_model)
    @profile_ns.response(400, 'Invalid input', error_model)
    @profile_ns.response(404, 'User not found', error_model)
    @profile_ns.response(409, 'Conflict (e.g., email exists)', error_model)
    def put(self):
        """Update user profile"""
        data = ProfileSchema(**request.get_json())
        return updateprofile(session=db.session, data=data)