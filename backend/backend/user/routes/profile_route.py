from flask import Blueprint, request
from flask_restx import Resource
from backend.extensions import db
from backend.utilities.api import api
from ..controllers.profile_controller import getprofile, updateprofile, update_password
from ..swagger_models.auth_models import error_model
from ..middleware.auth_middleware import login_required
from ..schema.profile import ProfileSchema, UpdatePasswordSchema
from ..swagger_models.profile_models import (
    profile_model,
    profile_response_model,
)
from backend.utilities.api import json_response as _

from flask import g

# Blueprint setup
profile_bp = Blueprint("profile", __name__, url_prefix="/api/v1")

# API initialization
profile_ns = api.namespace("/api/v1/profile", description="Profile operations")  #  noqa

# Register models (corrected assignment)
api.models[profile_model.name] = profile_model
api.models[profile_response_model.name] = profile_response_model
api.models[error_model.name] = error_model

# Add namespace
api.add_namespace(profile_ns)  # noqa


# TODO: Haseeb -> Junaid Add profile api - Junaid: -> reply -> done
@profile_ns.route("/")
class ProfileResource(Resource):
    @profile_ns.doc("get_user_profile")
    @login_required
    @profile_ns.response(200, "Success", profile_response_model)
    @profile_ns.response(404, "User not found", error_model)
    def get(self):
        """Get current user's profile"""
        return getprofile()

    @profile_ns.doc("update_user_profile")
    @login_required
    @profile_ns.expect(profile_model)
    @profile_ns.response(200, "Profile updated", profile_response_model)
    @profile_ns.response(400, "Invalid input", error_model)
    @profile_ns.response(404, "User not found", error_model)
    @profile_ns.response(409, "Conflict (e.g., email exists)", error_model)
    def put(self):
        """Update user profile"""
        data = ProfileSchema(**request.get_json())
        return updateprofile(session=db.session, data=data)


@profile_ns.route("/change-password")
class ChangePasswordResource(Resource):
    @profile_ns.doc("get_user_profile")
    @login_required
    @profile_ns.response(200, "Success", profile_response_model)
    @profile_ns.response(404, "User not found", error_model)
    def patch(self):
        """Get current user's profile"""
        data = UpdatePasswordSchema(**request.get_json())
        update_password(
            user=g.user,
            session=db.session,
            old_password=data.old_password,
            password=data.password,
        )
        return _({"message": "Password updated successfully"}, 200)
