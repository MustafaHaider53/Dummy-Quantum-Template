from flask import Flask
import os
from flask_session import Session
from flask_login import LoginManager
from .extensions import db, migrate, mail
from .config import Config
from flask_cors import CORS
import logging
from .utilities.api import api
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address


from .utilities.celery_utils import make_celery

logger = logging.getLogger(__name__)


limiter = Limiter(
    get_remote_address,
    app=None,
    default_limits=["2000 per day", "200 per hour"],
    storage_uri=os.environ.get("REDIS_URL", "redis://localhost:6379/0"),
    strategy="fixed-window",
)


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    global celery
    celery = make_celery(app)

    db.init_app(app)
    migrate.init_app(app, db)
    limiter.init_app(app)

    # Configure session before CORS
    Session(app)
    app.redis = app.config["SESSION_REDIS"]

    # Update session configuration for cross-origin requests
    app.config.update(
        SESSION_COOKIE_SECURE=False,  # Set to True in production with HTTPS
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="None",  # Required for cross-origin requests
        SESSION_COOKIE_DOMAIN=None,  # Allow all domains
    )

    # Comprehensive CORS configuration TODO: Haseeb -> not secure
    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": [
                    "http://localhost:5174",
                    "http://localhost:5173",
                    "http://localhost:3000",
                    "https://daf8e2b3259f.ngrok-free.app",
                    "https://quantum-edge-shibbal66s-projects.vercel.app",
                    "https://quantum-edge-gamma.vercel.app",
                ],
                "methods": ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
                "allow_headers": [
                    "Content-Type",
                    "Authorization",
                    "X-Requested-With",
                    "Accept",
                    "Origin",
                ],
                "supports_credentials": True,
                "expose_headers": ["Content-Type", "Authorization", "Set-Cookie"],
            }
        },
        origins=[
            "http://localhost:5174",
            "http://localhost:5173",
            "http://localhost:3000",
            "https://daf8e2b3259f.ngrok-free.app",
            "https://quantum-edge-shibbal66s-projects.vercel.app",
            "https://quantum-edge-gamma.vercel.app",
        ],
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allow_headers=[
            "Content-Type",
            "Authorization",
            "X-Requested-With",
            "Accept",
            "Origin",
        ],
        supports_credentials=True,
    )

    from user.error_handlers import register_error_handlers

    register_error_handlers(app)

    # Mailing server
    mail.init_app(app)

    # Initialize Flask-Login
    login_manager = LoginManager(app)
    login_manager.login_view = "auth.login"

    # Token utilities
    from .utilities.token import decode_token
    from user.models.user import User

    app.token_util = type("TokenUtil", (), {"decode_token": decode_token})
    app.user_loader = lambda user_id: User.query.get(int(user_id))

    @login_manager.user_loader
    def load_user(user_id):
        return app.user_loader(user_id)

    from user.models.rbac import RolePermission, Permission  # noqa: F401

    # Register blueprints and create tables
    with app.app_context():
        # db.create_all()
        from user.routes import auth_route, profile_route
        from backend.budget.routes import budget_routes

        app.register_blueprint(auth_route.auth_bp)
        app.register_blueprint(profile_route.profile_bp)
        app.register_blueprint(budget_routes.budget_bp)

        api.init_app(app)
        # from .config import Config
        logger.info(Config.SQLALCHEMY_DATABASE_URI)

    return app
