# backend/user/error_handlers.py
import logging
from flask import jsonify
import functools
import traceback
from backend.utilities.exceptions import CustomException

logger = logging.getLogger(__name__)


def register_error_handlers(app):
    @app.errorhandler(500)
    def internal_server_error(error):
        """Handle 500 Internal Server Error."""
        logger.error(f"Internal server error: {error}")
        return jsonify(
            {
                "message": f"{error}",
            }
        ), 500


def exception_handler(func):
    """Decorator to wrap a function in try/except."""

    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        try:
            return func(*args, **kwargs)
        except Exception as e:
            print(f"[ERROR] Exception in {func.__name__}: {e}")
            traceback.print_exc()
            raise CustomException(str(e), status_code=400)

    return wrapper


class CatchExcAndRaiseCustomException(type):
    """Metaclass that wraps all callable methods with exception_handler."""

    def __new__(mcs, name, bases, namespace):
        for attr_name, attr_value in namespace.items():
            if callable(attr_value) and not attr_name.startswith("__"):
                namespace[attr_name] = exception_handler(attr_value)
        return super().__new__(mcs, name, bases, namespace)
