from flask import Flask
from flask_session import Session
from flask_login import LoginManager
from .extensions import db, migrate, mail
from .config import Config
from flask_cors import CORS

from .utilities.celery_utils import make_celery


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    global celery
    celery = make_celery(app)

    db.init_app(app)
    migrate.init_app(app, db)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    from .error_handlers import register_error_handlers

    register_error_handlers(app)

    # Configure Redis connection & Session
    Session(app)
    app.redis = app.config["SESSION_REDIS"]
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

    from .models.rbac import RolePermission,Permission
    
    # Register blueprints and create tables
    with app.app_context():
        db.create_all()
        from .routes import auth_route,profile_route
        app.register_blueprint(auth_route.auth_bp)
        app.register_blueprint(profile_route.profile_bp)

        from .services.authz_service import AuthService

        AuthService.init_permissions(session=db.session)

    return app
