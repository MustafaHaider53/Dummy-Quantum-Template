# backend/user/error_handlers.py
from flask import jsonify, request
from werkzeug.exceptions import HTTPException, NotFound
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from pydantic import ValidationError as PydanticValidationError
from marshmallow import ValidationError as MarshmallowValidationError
import logging

logger = logging.getLogger(__name__)


def register_error_handlers(app):
    @app.errorhandler(NotFound)
    def not_found_exception(error):
        """Handle NotFound exceptions specifically."""
        logger.warning(f"NotFound exception: {request.url} - Method: {request.method}")
        return jsonify(
            {
                "detail": "Resource not found",
                "path": request.path,
                "method": request.method,
            }
        ), 404

    @app.errorhandler(400)
    def bad_request(error):
        """Handle 400 Bad Request errors."""
        message = (
            str(error.description) if hasattr(error, "description") else str(error)
        )
        return jsonify(
            {
                "detail": message,
            }
        ), 400

    @app.errorhandler(401)
    def unauthorized(error):
        """Handle 401 Unauthorized errors."""
        return jsonify(
            {
                "detail": str(error.description)
                if hasattr(error, "description")
                else "Authentication required",
            }
        ), 401

    @app.errorhandler(403)
    def forbidden(error):
        """Handle 403 Forbidden errors."""
        return jsonify(
            {
                "detail": str(error.description)
                if hasattr(error, "description")
                else "Access denied",
            }
        ), 403

    @app.errorhandler(404)
    def not_found(error):
        """Handle 404 Not Found errors."""
        return jsonify(
            {
                "detail": str(error.description)
                if hasattr(error, "description")
                else "Resource not found",
            }
        ), 404

    @app.errorhandler(409)
    def conflict(error):
        """Handle 409 Conflict errors."""
        return jsonify(
            {
                "detail": str(error.description)
                if hasattr(error, "description")
                else str(error),
            }
        ), 409

    @app.errorhandler(422)
    def unprocessable_entity(error):
        """Handle 422 Unprocessable Entity errors."""
        return jsonify(
            {
                "detail": str(error.description)
                if hasattr(error, "description")
                else str(error),
            }
        ), 422

    @app.errorhandler(500)
    def internal_server_error(error):
        """Handle 500 Internal Server Error."""
        logger.error(f"Internal server error: {error}")
        return jsonify(
            {
                "detail": "An unexpected error occurred",
            }
        ), 500

    @app.errorhandler(IntegrityError)
    def integrity_error(error):
        """Handle database integrity errors."""
        logger.error(f"Database integrity error: {error}")
        return jsonify(
            {
                "detail": "Data constraint violation",
            }
        ), 409

    @app.errorhandler(SQLAlchemyError)
    def sqlalchemy_error(error):
        """Handle general SQLAlchemy errors."""
        logger.error(f"SQLAlchemy error: {error}")
        return jsonify(
            {
                "detail": "Database operation failed",
            }
        ), 500

    @app.errorhandler(HTTPException)
    def handle_http_exception(error):
        """Handle all HTTP exceptions."""
        return jsonify(
            {
                "detail": error.description,
            }
        ), error.code

    # TODO check integration with swagger
    @app.errorhandler(PydanticValidationError)
    def pydantic_validation_error(error):
        """Handle Pydantic validation errors."""
        return error.json(), 400

    # TODO check integration with swagger
    @app.errorhandler(MarshmallowValidationError)
    def marshmallow_validation_error(error):
        """Handle Marshmallow validation errors."""
        return jsonify({"detail": "Validation failed", "errors": error.messages}), 400

    @app.errorhandler(Exception)
    def general_exception(error):
        """Handle any unhandled exceptions."""
        logger.error(f"Unhandled exception: {error}")
        return jsonify(
            {
                "detail": "An unexpected error occurred",
            }
        ), 500
