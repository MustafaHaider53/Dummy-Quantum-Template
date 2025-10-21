from functools import wraps
from flask import request, g
from backend.user.models.group import Group
from backend.utilities.exceptions import CustomException
from backend.utilities.token import decode_token
from sqlalchemy.orm import joinedload
from werkzeug.local import LocalProxy
from backend.extensions import db


def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        """
        This decorator is used to check if the user is authenticated.
        It will raise an exception if the user is not authenticated.
        """
        set_user(request)
        return f(*args, **kwargs)

    return decorated_function


def login(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        """
        This decorator is used to check if the user is authenticated.
        It will raise an exception if the user is not authenticated.
        """
        auth_header = request.headers.get("Authorization", "")
        if auth_header:
            set_user(request)
        return f(*args, **kwargs)

    return decorated_function


def set_user(request):
    payload = get_token_payload(request)
    group = fetch_group(tenant_id=payload["tenant_id"], user_id=payload["user_id"])
    group.raise_exception_if_group_is_not_active()
    g.group = group
    g.user = group.user
    g.tenant = group.tenant
    g.role = group.group
    g.is_admin = group.user.is_admin


def get_token_payload(request: LocalProxy):
    """
    This function is used to get the token payload from the request.
    It will raise an exception if the token is not provided.
    """
    token = None
    auth_header = request.headers.get("Authorization", "")
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header.split()[-1]
    if not (auth_header or token):
        raise CustomException("Authentication credentails weren't provided", 401)
    return decode_token(token)


def fetch_group(tenant_id: str, user_id: str):
    """
    This function is used to fetch the group from the database.
    It will raise an exception if the group is not found.
    """

    return (
        db.session.query(Group)
        .filter(
            Group.tenant_id == tenant_id,
            Group.user_id == user_id,
        )
        .options(joinedload(Group.user), joinedload(Group.tenant))
        .first_or_404()
    )
