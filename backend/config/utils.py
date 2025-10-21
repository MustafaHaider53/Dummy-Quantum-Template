# -*- coding: utf-8 -*-
"""Helper utilities and decorators."""
from functools import wraps
from flask import flash, abort, current_app
from flask_login import current_user
import datetime as dt

def flash_errors(form, category="warning"):
    """Flash all errors for a form."""
    for field, errors in form.errors.items():
        for error in errors:
            flash(f"{getattr(form, field).label.text} - {error}", category)

def current_utc_time():
    return dt.datetime.now(dt.timezone.utc)

def require_permission(permission: str):
    """Decorator to require a specific permission."""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            if not current_user.is_authenticated:
                abort(401)
            
            if not current_user.has_permission(permission):
                current_app.logger.warning(
                    f"User {current_user.username} attempted to access {f.__name__} "
                    f"without permission: {permission}"
                )
                abort(403)
            
            return f(*args, **kwargs)
        return decorated_function
    return decorator

def require_role_level(min_level: int):
    """Decorator to require a minimum role level."""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            if not current_user.is_authenticated:
                abort(401)
            
            role = current_user.get_current_role()
            if not role or role.level < min_level:
                current_app.logger.warning(
                    f"User {current_user.username} attempted to access {f.__name__} "
                    f"with insufficient role level. Required: {min_level}, Current: {role.level if role else 0}"
                )
                abort(403)
            
            return f(*args, **kwargs)
        return decorated_function
    return decorator

def require_admin():
    """Decorator to require admin role."""
    return require_role_level(3)  # Admin level

def require_manager():
    """Decorator to require manager or higher role."""
    return require_role_level(2)  # Manager level or higher

def get_user_permissions(user) -> list:
    """Get all permissions for a user."""
    if not user:
        return []
    return user.get_permissions()

def check_permission(user, permission: str) -> bool:
    """Check if user has specific permission."""
    if not user:
        return False
    return user.has_permission(permission)

def get_tenant_users(tenant_id: int):
    """Get all users for a specific tenant."""
    from config.user.models import User
    return User.query.filter_by(tenant_id=tenant_id, active=True).all()

def get_tenant_roles(tenant_id: int):
    """Get all roles for a specific tenant."""
    from config.user.models import Role
    return Role.query.filter_by(tenant_id=tenant_id, is_active=True).all()