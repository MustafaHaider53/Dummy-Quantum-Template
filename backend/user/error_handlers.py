# backend/user/error_handlers.py
import logging
from flask import jsonify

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

    #
    # @app.errorhandler(Exception)
    # def general_exception(error):
    #     """Handle any unhandled exceptions."""
    #     logger.error(f"Unhandled exception: {error}")
    #     return jsonify(
    #         {
    #             "message": f"{error}",
    #         }
    #     ), 500
