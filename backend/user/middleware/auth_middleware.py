from functools import wraps
from flask import request, g, session as flask_session, current_app
from werkzeug.exceptions import Unauthorized
from datetime import datetime
from ..models import User, Tenant
from ..utilities.exceptions import CustomException


def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        token = flask_session.get("access_token")
        if not token:
            auth_header = request.headers.get("Authorization")
            if auth_header and auth_header.startswith("Bearer "):
                token = auth_header.split()[1]
        if not token:
            current_app.logger.error("No token provided")
            raise Unauthorized("Missing authentication token")
        payload = current_app.token_util.decode_token(token)
        current_app.logger.debug(f"Raw token payload: {payload}")
        if datetime.utcnow() > datetime.fromtimestamp(payload["exp"]):
            current_app.logger.warning("Token expired")
            flask_session.clear()
            raise Unauthorized("Token expired")

        token_user_id = payload.get("user_id")
        token_email = payload.get("email")

        if not token_user_id and not token_email:
            current_app.logger.error("Token missing both user_id and email")
            raise Unauthorized("Invalid token claims")

        current_app.logger.info(
            f"Token contains - user_id: {token_user_id}, email: {token_email}"
        )

        user = None
        query_filters = []

        if token_user_id:
            if str(token_user_id).isdigit():
                query_filters.append(User.id == int(token_user_id))

            else:
                query_filters.append(User.id == str(token_user_id))
        if token_email:
            query_filters.append(User.email == token_email)

        from sqlalchemy import or_

        if query_filters:
            user = User.query.filter(or_(*query_filters)).first()

        if not user:
            current_app.logger.error(
                f"No user found for: user_id={token_user_id}, email={token_email}"
            )
            raise Unauthorized("User account not found")

        if not getattr(user, "active", True):
            current_app.logger.warning(f"User account inactive: {user.id}")
            raise Unauthorized("User account inactive")

        valid_ids = [str(user.id), user.email]
        if token_user_id and str(token_user_id) not in valid_ids:
            current_app.logger.error(
                f"Token user_id mismatch! Token: {token_user_id}, DB ID: {user.id}, Email: {user.email}"
            )
            raise Unauthorized("Invalid user credentials")
        tenant = Tenant.query.filter(Tenant.id == payload["tenant_id"]).first()
        if not tenant:
            raise CustomException("Tenant not found", 404)
        # TODO Haseeb -> Junaid need to set role in tenant for user as well so that we can use it in the future for permissions
        # In future let's update the logic to fetch tenant filter groups in tenant with user_id and that will become role
        # if we use group instead of user_id and role we'll save an extra db query: point to ponder
        g.user = user
        g.user_id = user.id
        g.tenant = tenant
        g.tenant_id = tenant.id
        current_app.logger.info(f"Authenticated user: ID={user.id}, Email={user.email}")

        # group = Group.query.filter(
        #     Group.tenant_id == tenant.id,
        #     Group.user_id == user.id,
        #     Group.is_active == True
        # ).first()
        # if not group:
        #     raise CustomException("User does not belong to this tenant", 403)
        # g.group = group
        # g.role = group.group
        # current_app.logger.info(f"User role in tenant: {group.group}")

        return f(*args, **kwargs)

    return decorated_function
