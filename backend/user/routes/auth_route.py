# backend/user/routes/auth_route.py
from flask import Blueprint, request
from flask_restx import Resource
import logging
from backend.extensions import db
from backend.utilities.api import api, json_response as _
from ..controllers.auth_controller import invite_user
from backend.extensions import limiter
from backend.user.controllers.auth_controller import (
    signup_user,
    login_user,
    forgot_password,
    reset_password,
    verify_reset_password_otp,
    verify_2fa,
    switch_account,
    get_account_roles,
    delete_group,
    update_group_role,
    get_account_members,
)
from backend.user.schema.auth import (
    LoginRequest,
    SignupRequest,
    ForgotPassword,
    ResetPasswordRequest,
    OtpRequest,
    SwitchAccount,
    UpdateGroupRole,
    InviteUser,  # noqa
)
from backend.user.swagger_models.auth_models import (
    auth_ns,
    signup_model,
    login_model,
    forgot_password_model,
    reset_password_model,
    signup_response_model,
    login_response_model,
    forgot_password_response_model,
    reset_password_response_model,
    error_model,
    verify_2fa_model,
    opt_model,
    switch_account_model,
)
from backend.user.middleware.auth_middleware import login_required
from backend.utilities.permissions import permission_required


# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create Blueprint
auth_bp = Blueprint("auth", __name__, url_prefix="/api/v1")

# Create Flask-RESTX API
auth_ns = api.namespace("/api/v1/auth", description="Authentication operations")  # noqa


# Register models
api.models[signup_model.name] = signup_model
api.models[login_model.name] = login_model
api.models[forgot_password_model.name] = forgot_password_model
api.models[reset_password_model.name] = reset_password_model
api.models[signup_response_model.name] = signup_response_model
api.models[login_response_model.name] = login_response_model
api.models[forgot_password_response_model.name] = forgot_password_response_model
api.models[reset_password_response_model.name] = reset_password_response_model
api.models[error_model.name] = error_model
api.models[opt_model.name] = opt_model
api.models[switch_account_model.name] = switch_account_model
api.models[verify_2fa_model.name] = verify_2fa_model

# Register namespace
api.add_namespace(auth_ns)


@auth_ns.route("/signup")
class SignupResource(Resource):
    @auth_ns.doc("signup_user")
    @auth_ns.expect(signup_model, validate=True)
    @auth_ns.response(201, "User created successfully", signup_response_model)
    @auth_ns.response(400, "Invalid input data", error_model)
    @auth_ns.response(409, "Email already exists", error_model)
    def post(self):
        data = SignupRequest(**request.get_json())
        result = signup_user(data, session=db.session)
        return _(result, 201)


@auth_ns.route("/test")
class TestResource(Resource):
    @auth_ns.doc("test")
    @auth_ns.expect(signup_model, validate=True)
    @auth_ns.response(201, "User created successfully", signup_response_model)
    @auth_ns.response(400, "Invalid input data", error_model)
    @auth_ns.response(409, "Email already exists", error_model)
    def post(self):
        from backend.utilities.token import create_user_access_token
        from backend.user.models import User

        data = request.get_json()

        user = (
            db.session.query(User)
            .filter(User.email == data.get("email").lower().strip())
            .first()
        )
        if not user:
            return _({"message": "User not found"}, 404)
        token = create_user_access_token(user)

        return _({"token": token}, 201)


@auth_ns.route("/signin")
class LoginResource(Resource):
    @limiter.limit("50 per day")
    @auth_ns.doc("login_user")
    @auth_ns.expect(login_model)
    @auth_ns.response(200, "Login successful", login_response_model)
    @auth_ns.response(429, "Too many requests", error_model)
    @auth_ns.response(400, "Invalid input data", error_model)
    @auth_ns.response(401, "Invalid credentials", error_model)
    def post(self):
        data = LoginRequest(**request.get_json())
        result = login_user(data, session=db.session)
        return _(result, 200)


@auth_ns.route("/forgot-password")
class ForgotPasswordResource(Resource):
    @limiter.limit("5 per day")
    @auth_ns.doc("forgot_password")
    @auth_ns.expect(forgot_password_model, validate=True)
    @auth_ns.response(
        200, "Verification email sent successfully", forgot_password_response_model
    )
    @auth_ns.response(400, "Invalid input data", error_model)
    @auth_ns.response(404, "Email not found", error_model)
    def post(self):
        # TODO: Haseeb -> add logic to prevent multiple requests in a minute from same email
        data = ForgotPassword(**request.get_json())
        result = forgot_password(data.email, db.session)
        return _(result, 200)


@auth_ns.route("/reset-password")
class ResetPasswordResource(Resource):
    @limiter.limit("5 per day")
    @auth_ns.doc("reset_password")
    @auth_ns.expect(reset_password_model, validate=True)
    @auth_ns.response(200, "Password reset successful", reset_password_response_model)
    @auth_ns.response(400, "Invalid input data", error_model)
    @auth_ns.response(404, "Invalid or expired verification code", error_model)
    def post(self):
        """Reset password using email, verification code, and new password"""
        data = ResetPasswordRequest(**request.get_json())
        result = reset_password(data, db.session)
        return _(result, 200)


# TODO: Haseeb -> Junaid Add ns_models here for swagger docs -> Juniad-> done
@auth_ns.route("/invite-reset-password-otp")
class InviteResetPasswordResource(Resource):
    @auth_ns.doc("invite_reset_password_otp")
    @auth_ns.expect(opt_model)
    @auth_ns.response(200, "Successfully verified")
    @auth_ns.response(400, "Invalid input data")
    @auth_ns.response(401, "Invalid or expired code")
    def post(self):
        """Verify reset password otp"""
        result = verify_reset_password_otp(OtpRequest(**request.get_json()), db.session)
        return _(result, 200)


@auth_ns.route("/verify_2fa")
class Verify2FAResource(Resource):
    @limiter.limit("50 per day")
    @auth_ns.doc("verify_2fa", security=None)
    @auth_ns.expect(verify_2fa_model)
    @auth_ns.response(200, "Successfully verified")
    @auth_ns.response(400, "Invalid input data")
    @auth_ns.response(401, "Invalid or expired code")
    @auth_ns.response(500, "Internal server error")
    def post(self):
        result = verify_2fa(OtpRequest(**request.get_json()), session=db.session)
        return result, 200


@auth_ns.route("/switch_account")
class SwitchAccountResource(Resource):
    @login_required
    @auth_ns.doc("switch_account")
    @auth_ns.expect(switch_account_model, validate=True)
    @permission_required("create_group_role", db.session)
    def post(self):
        """Switch account"""
        data = SwitchAccount(**request.get_json())
        result = switch_account(data, db.session)
        return _(result, 200)

    @login_required
    @auth_ns.doc("switch_account")
    def get(self):
        """get list of all accounts in tenant"""
        # TODO: Haseeb -> block advisors from listing all users
        result = get_account_roles(
            page=request.args.get("page", 1, type=int),
            per_page=request.args.get("per_page", 10, type=int),
            session=db.session,
        )
        return _(result, 200)


@auth_ns.route("/members")
class MemberAccountResource(Resource):
    @login_required
    @permission_required("invite_users", db.session)
    @auth_ns.doc("members")
    @auth_ns.response(200, "User invited successfully")
    @auth_ns.response(401, "Unauthorized")
    @auth_ns.response(403, "Insufficient permissions")
    @auth_ns.response(404, "Tenant not found")
    @auth_ns.response(409, "User already exists in tenant")
    def post(self):
        """Invite user to the tenant"""
        result = invite_user(InviteUser(**request.get_json()), db.session)
        return _(result, 200)

    @login_required
    @auth_ns.doc("members")
    def get(self):
        """get list of all accounts in tenant"""
        # TODO: Haseeb -> block advisors from listing all users
        result = get_account_members(
            page=request.args.get("page", 1, type=int),
            per_page=request.args.get("per_page", 10, type=int),
            session=db.session,
        )
        return _(result, 200)

    @login_required
    @auth_ns.doc("update_group_role")
    @auth_ns.response(200, "Group role updated successfully")
    @permission_required("update_group_role", db.session)
    def patch(self):
        """update group role"""
        # TODO: Haseeb -> add logic to prevent ADVISOR from updating group role
        data = UpdateGroupRole(**request.get_json())
        result = update_group_role(data, db.session)
        return _(result, 200)

    @login_required
    @auth_ns.doc("delete_group_role")
    @auth_ns.response(200, "Group role deleted successfully")
    @permission_required("delete_group_role", db.session)
    def delete(self):
        """update group role"""
        # TODO: Haseeb -> add logic to prevent ADVISOR from updating group role
        data = SwitchAccount(**request.get_json())
        result = delete_group(data, db.session)
        return _(result, 200)
