# backend/user/swagger_models/auth_models.py
from flask_restx import Namespace, fields

auth_ns = Namespace('auth', description='Authentication operations')

signup_model = auth_ns.model('SignupRequest', {
    'email': fields.String(required=True, description='Email', example='john@example.com'),
    'password': fields.String(required=True, description='Password', example='Secret123!'),
    'first_name': fields.String(required=True, description='First name'),
    'last_name': fields.String(required=True, description='Last name'),
    'phone_number': fields.String(required=True, description='Phone number')
})

login_model = auth_ns.model('LoginRequest', {
    'email': fields.String(required=True, description='Email'),
    'password': fields.String(required=True, description='Password')
})

forgot_password_model = auth_ns.model('ForgotPasswordRequest', {
    'email': fields.String(required=True, description='Email')
})


reset_password_model = auth_ns.model('ResetPasswordRequest', {
    'email': fields.String(required=True, description='User email address'),
    'verification_code': fields.String(required=True, description='6-digit verification code'),
    'new_password': fields.String(required=True, description='New password (min 6 characters)')
})

# Response Models
signup_response_model = auth_ns.model('SignupResponse', {
    'message': fields.String(),
    'user_id': fields.Integer(),
    'tenant_id': fields.Integer(),
    'group': fields.String(),
    'phone_number': fields.String(),
    'first_name': fields.String(),
    'last_name': fields.String(),
    'email': fields.String()
})

login_response_model = auth_ns.model('LoginResponse', {
    'access_token': fields.String(),
    'token_type': fields.String(example='bearer')
})

forgot_password_response_model = auth_ns.model('ForgotPasswordResponse', {
    'message': fields.String(description='Success message'),
    'detail': fields.String(description='Additional details')
})

verify_reset_code_response_model = auth_ns.model('VerifyResetCodeResponse', {
    'message': fields.String(description='Success message'),
    'reset_token': fields.String(description='Reset token for password change')
})

reset_password_response_model = auth_ns.model('ResetPasswordResponse', {
    'message': fields.String(description='Success message')
})

# Error Model
error_model = auth_ns.model('ErrorResponse', {
    'error': fields.String(),
    'message': fields.String(),
    'details': fields.Raw(required=False)
})