from flask_restx import fields, Namespace

# Create the namespace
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
    'token': fields.String(required=True, description='Reset token'),
    'new_password': fields.String(required=True, description='New password')
})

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
    'message': fields.String(),
    'reset_token': fields.String()
})

reset_password_response_model = auth_ns.model('ResetPasswordResponse', {
    'message': fields.String()
})

error_model = auth_ns.model('ErrorResponse', {
    'error': fields.String(),
    'message': fields.String(),
    'details': fields.Raw(required=False)
})