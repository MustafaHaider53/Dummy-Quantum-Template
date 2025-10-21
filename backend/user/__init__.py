from flask import Flask
from .extensions import migrate, db
# from .middleware.customer_middleware import Site_maintance
from backend.user.config import Config


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)

    # Register error handlers
    from .error_handlers import register_error_handlers
    register_error_handlers(app)

    # Import models
    from backend.user.models.user import User
    from backend.user.models.tenant import Tenant
    from backend.user.models.group import Group

    # Manually push app context and create tables (temporary solution)
    with app.app_context():
        db.create_all()  # Creates tables if they don't exist

        # Register blueprints
        from backend.user.routes.auth_route import auth_bp
        app.register_blueprint(auth_bp)

    return app