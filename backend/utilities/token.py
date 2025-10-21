# backend/user/utilities/token.py

from datetime import datetime as dt, timedelta, UTC
from jose import jwt, JWTError
from environs import Env
from backend.utilities.exceptions import CustomException
from user.models.group import Group

env = Env()
env.read_env()


SECRET_KEY = "insecure-6zb8xbx0u)ae=1&^4pmijlx$wq_3ibh_9!qe&6gh94+zoa#oy@"
ALGORITHM = "HS256"


def create_user_access_token(user, expires_minutes: int = 30, tenant_id: str = None):
    token_data = {
        "user_id": user.id,
        "tenant_id": tenant_id if tenant_id else user.tenant.id,
        "group_id": Group.query.filter(
            Group.user_id == user.id, Group.tenant_id == user.tenant.id
        )
        .first_or_404()
        .id,
        "exp": dt.now(UTC) + timedelta(minutes=expires_minutes),
    }
    return jwt.encode(token_data, SECRET_KEY, algorithm=ALGORITHM)


def create_access_token(data: dict, expires_minutes: int = 86400):
    to_encode = data.copy()
    expire = dt.now(UTC) + timedelta(minutes=expires_minutes)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def decode_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        raise CustomException("Token is invalid or expired", 403)
