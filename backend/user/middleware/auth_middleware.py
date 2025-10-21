from functools import wraps
from flask import request, g, current_app
from werkzeug.exceptions import Unauthorized
from flask_login import current_user

def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        # Check Flask-Login session first
        if current_user.is_authenticated:
            g.user = current_user
            return f(*args, **kwargs)
            
        # Check JWT token
        auth_header = request.headers.get('Authorization')
        if not auth_header:
            raise Unauthorized('Authorization header is missing')

        try:
            token = auth_header.split()[1]  # Get bearer token
            payload = current_app.token_util.decode_token(token)
            user = current_app.user_loader(payload['user_id'])
            
            if not user or not user.active:
                raise Unauthorized('Invalid or inactive user')
                
            g.user = user
            return f(*args, **kwargs)
            
        except Exception as e:
            raise Unauthorized(f'Invalid token: {str(e)}')
            
    return decorated_function