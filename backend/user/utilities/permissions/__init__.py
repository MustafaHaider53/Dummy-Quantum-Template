from functools import wraps
from ...services.authz_service import AuthService
from ...utilities.exceptions import CustomException


def permission_required(permission_name: str, session):
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            if not AuthService.has_permission(
                permission_name=permission_name, session=session
            ):
                raise CustomException(
                    "You don't have permission to perform this action", 403
                )
            return f(*args, **kwargs)

        return wrapper

    return decorator
