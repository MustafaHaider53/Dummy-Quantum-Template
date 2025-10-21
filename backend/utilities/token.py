# backend/user/utilities/token.py

from datetime import datetime as dt, timedelta, timezone
from jose import jwt, JWTError
from backend.user.models.group import Group
from backend.config import Config
from backend.utilities.exceptions import CustomException


def create_user_access_token(user, expires_minutes: int = 86400, tenant_id: str = None):
    token_data = {
        "user_id": user.id,
        "tenant_id": tenant_id if tenant_id else user.tenant.id,
        "group_id": Group.query.filter(
            Group.user_id == user.id, Group.tenant_id == user.tenant.id
        )
        .first_or_404()
        .id,
        "exp": dt.now(timezone.utc) + timedelta(minutes=expires_minutes),
    }
    return jwt.encode(token_data, Config.SECRET_KEY, algorithm=Config.ALGORITHM)


def decode_token(token: str):
    try:
        payload = jwt.decode(token, Config.SECRET_KEY, algorithms=[Config.ALGORITHM])
        return payload
    except JWTError:
        raise CustomException("Token is invalid or expired", 403)
