from flask import Flask,request
from flask_session import Session
from flask_login import LoginManager
import redis
from .extensions import db, migrate
from backend.user.config import Config


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    # Initialize database
    db.init_app(app)
    migrate.init_app(app, db)
    from .error_handlers import register_error_handlers
    register_error_handlers(app)

    # Configure Redis connection
    redis_connection = redis.from_url(app.config['REDIS_URL'])
    
    Session(app)

    # Initialize Flask-Login
    login_manager = LoginManager(app)
    login_manager.login_view = 'auth.login'

    # Token utilities
    from .utilities.token import decode_token
    from backend.user.models.user import User
    from backend.user.models.tenant import Tenant
    from backend.user.models.group import Group
    
    app.token_util = type('TokenUtil', (), {'decode_token': decode_token})
    app.user_loader = lambda user_id: User.query.get(int(user_id))
    

    @login_manager.user_loader
    def load_user(user_id):
        return app.user_loader(user_id)

    # Register blueprints and create tables
    with app.app_context():
        db.create_all()
        
        # Import and register blueprints
        from .routes.auth_route import auth_bp
        app.register_blueprint(auth_bp)

    return app