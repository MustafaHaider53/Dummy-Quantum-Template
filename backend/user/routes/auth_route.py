# backend/user/routes/auth_route.py
from flask import Blueprint, request, g
from flask_restx import Resource
import logging
from ..middleware.auth_middleware import login_required
from ..extensions import db
from user.utilities.api import CustomAPI, json_response as _
from ..utilities.permissions import permission_required
from user.controllers.auth_controller import (
    signup_user,
    login_user,
    forgot_password,
    reset_password,
    invite_user,
    verify_reset_password_otp,
    verify_2fa
)
from user.schema.auth import (
    LoginRequest,
    SignupRequest,
    ForgotPassword,
    ResetPasswordRequest,
    InviteUser,
    OtpRequest,
)
from user.swagger_models.auth_models import (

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
    verify_2fa_model
)


# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create Blueprint
auth_bp = Blueprint("auth", __name__, url_prefix="/api/v1")

# Create Flask-RESTX API
api = CustomAPI(
    auth_bp,
    title="Authentication API",
    version="1.0",
    description="Authentication Service",
    doc="/docs/",
)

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

# Register namespace
api.add_namespace(auth_ns)

@auth_ns.route('/signup')
class SignupResource(Resource):
    @auth_ns.doc('signup_user')
    @auth_ns.expect(signup_model, validate=True)
    @auth_ns.response(201, 'User created successfully', signup_response_model)
    @auth_ns.response(400, 'Invalid input data', error_model)
    @auth_ns.response(409, 'Email already exists', error_model)
    def post(self):
        data = SignupRequest(**request.get_json())
        result = signup_user(data, session=db.session)
        return _(result, 201)


@auth_ns.route('/signin')
class LoginResource(Resource):
    @auth_ns.doc('login_user')
    @auth_ns.expect(login_model)
    @auth_ns.response(200, 'Login successful', login_response_model)
    @auth_ns.response(400, 'Invalid input data', error_model)
    @auth_ns.response(401, 'Invalid credentials', error_model)
    def post(self):
        data = LoginRequest(**request.get_json())        
        result = login_user(data, session=db.session)
        return _(result, 200)


@auth_ns.route('/forgot-password')
class ForgotPasswordResource(Resource):
    @auth_ns.doc('forgot_password')
    @auth_ns.expect(forgot_password_model, validate=True)
    @auth_ns.response(200, 'Verification email sent successfully', forgot_password_response_model)
    @auth_ns.response(400, 'Invalid input data', error_model)
    @auth_ns.response(404, 'Email not found', error_model)
    def post(self):
        # TODO: Haseeb -> add logic to prevent multiple requests in a minute from same email
        data = ForgotPassword(**request.get_json())
        result = forgot_password(data.email, db.session)
        return _(result, 200)

@auth_ns.route('/reset-password')
class ResetPasswordResource(Resource):
    @auth_ns.doc('reset_password')
    @auth_ns.expect(reset_password_model, validate=True)
    @auth_ns.response(200, 'Password reset successful', reset_password_response_model)
    @auth_ns.response(400, 'Invalid input data', error_model)
    @auth_ns.response(404, 'Invalid or expired verification code', error_model)
    def post(self):
        """Reset password using email, verification code, and new password"""
        data = ResetPasswordRequest(**request.get_json())
        result = reset_password(data, db.session)
        return _(result, 200)


@auth_ns.route('/invite-user')
class InviteUserResource(Resource):
    @login_required
    @permission_required('invite_users', db.session)
    @auth_ns.doc('invite_user')
    @auth_ns.response(200, 'User invited successfully')
    @auth_ns.response(400, 'Invalid input data')
    @auth_ns.response(401, 'Unauthorized')
    @auth_ns.response(403, 'Insufficient permissions')
    @auth_ns.response(404, 'Tenant not found')
    @auth_ns.response(409, 'User already exists in tenant')
    def post(self):
        """Invite user to the tenant"""
        current_user = g.user
        result = invite_user(InviteUser(**request.get_json()), current_user.id, db.session)
        return _(result, 200)

    
# TODO: Haseeb -> Junaid Add ns_models here for swagger docs
@auth_ns.route('/invite-reset-password-otp')
class InviteResetPasswordResource(Resource):
    @auth_ns.doc('invite_reset_password_otp')
    def post(self):
        """Verify reset password otp"""
        result = verify_reset_password_otp(OtpRequest(**request.get_json()), db.session)
        return _(result, 200) 
   
# TODO: Haseeb -> Junaid Add profile api

@auth_ns.route('/verify_2fa')
class Verify2FAResource(Resource):
    @auth_ns.doc('verify_2fa', security=None)
    @auth_ns.expect(verify_2fa_model)  # You'll need to define this model
    @auth_ns.response(200, 'Successfully verified')
    @auth_ns.response(400, 'Invalid input data')
    @auth_ns.response(401, 'Invalid or expired code')
    @auth_ns.response(500, 'Internal server error')
    def post(self):
        result = verify_2fa(OtpRequest(**request.get_json()),session=db.session)
        return result, 200

