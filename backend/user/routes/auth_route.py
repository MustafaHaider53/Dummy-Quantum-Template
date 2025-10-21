# backend/user/routes/auth_route.py
from flask import Blueprint, request, jsonify, g
from flask_restx import Api, Resource, Namespace
from werkzeug.exceptions import BadRequest
from marshmallow import ValidationError
from pydantic import ValidationError as PydanticValidationError
import logging
from ..utilities.decorators import login_required
from ..extensions import db
from backend.user.controllers.auth_controller import (
    signup_user,
    login_user,
    forgot_password,
    reset_password,
    AuthController
)
from backend.user.schema.auth import (
    LoginRequest,
    SignupRequest,
    ForgotPassword, 
    InviteUser,
)
from backend.user.swagger_models import auth_models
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
    error_model
)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create Blueprint
auth_bp = Blueprint("auth", __name__, url_prefix="/api/v1")

# Create Flask-RESTX API
api = Api(auth_bp,
          title="Authentication API",
          version="1.0",
          description="Authentication Service",
          doc="/docs/")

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
        """Register a new user account"""
        # Get JSON data first
        print(request)
        data = SignupRequest(**request.get_json())
       
        # Process the signup - let HTTP exceptions bubble up
        result = signup_user(data, db.session)
        return result, 201


@auth_ns.route('/signin')
class LoginResource(Resource):
    @auth_ns.doc('login_user')
    @auth_ns.response(200, 'Login successful', login_response_model)
    @auth_ns.response(400, 'Invalid input data', error_model)
    @auth_ns.response(401, 'Invalid credentials', error_model)
    def post(self):
        """Authenticate and log in a user"""
        # Validate with Pydantic
        print("hello")
        data = LoginRequest(**request.get_json())        
        # Process the login - let HTTP exceptions bubble up
        result = login_user(data, db.session)
        return result, 200


@auth_ns.route('/forgot-password')
class ForgotPasswordResource(Resource):
    @auth_ns.doc('forgot_password')
    @auth_ns.response(200, 'Reset token generated successfully', forgot_password_response_model)
    @auth_ns.response(400, 'Invalid input data', error_model)
    @auth_ns.response(404, 'Email not found', error_model)
    def post(self):
        """Generate password reset token"""
        # Let HTTP exceptions bubble up
        data = ForgotPassword(**request.get_json())
        result = forgot_password(data.email, db.session)
        return result, 200


@auth_ns.route('/reset-password')
class ResetPasswordResource(Resource):
    @auth_ns.doc('reset_password')
    @auth_ns.expect(reset_password_model, validate=True)
    @auth_ns.response(200, 'Password reset successful', reset_password_response_model)
    @auth_ns.response(400, 'Invalid input data', error_model)
    @auth_ns.response(404, 'Invalid or expired token', error_model)
    def post(self):
        # TODO: Haseeb -> Junaid Clean unnecessary code
        """Reset password using reset token"""
        data = request.get_json()
        if not data:
            return {"detail": "No JSON data provided"}, 400
        
        token = data.get('token')
        new_password = data.get('new_password')
        
        if not token or not new_password:
            return {"detail": "Token and new password are required"}, 400
        
        # Let HTTP exceptions bubble up
        result = reset_password(token, new_password, db.session)
        return result, 200

@auth_ns.route('/invite-user')
class InviteUserResource(Resource):
    @auth_ns.doc('invite_user')
    @auth_ns.response(200, 'User invited successfully')
    @auth_ns.response(400, 'Invalid input data')
    @auth_ns.response(401, 'Unauthorized')
    @auth_ns.response(403, 'Insufficient permissions')
    @auth_ns.response(409, 'User already exists in tenant')
    @login_required
    def post(self):
        """Invite user to the tenant"""
        # TODO: Haseeb -> Haseeb Test and complete the code
        try:
            # Validate request data
            data = InviteUser(**request.get_json())
            
            # Get current user from Flask's global context
            current_user = g.user
            
            # Process the invitation
            result = AuthController.invite_user(data, current_user.id, db.session)
            
            return result.dict(), 200
            
        except Exception as e:
            # Let the error handlers deal with specific exceptions
            raise
