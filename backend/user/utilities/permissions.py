from functools import wraps
from flask import request,g
from ..services.authz_service import AuthService
from ..utilities.exceptions import CustomException

def permission_required(permission_name: str,session):
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            if not AuthService.has_permission(permission_name=permission_name, session=session):
                raise CustomException("Insyfficient permissions", 403)            
            return f(*args, **kwargs)
        return wrapper
    return decorator

