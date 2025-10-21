from flask_bcrypt import Bcrypt
from flask_caching import Cache
from flask_debugtoolbar import DebugToolbarExtension
from flask_login import LoginManager
from flask_migrate import Migrate
from flask_static_digest import FlaskStaticDigest
from flask_wtf.csrf import CSRFProtect
from flask_sqlalchemy import SQLAlchemy
from flask_redis import FlaskRedis
from flask_session import Session
from flask_mail import Mail


db                  = SQLAlchemy()
redis_client        = FlaskRedis()
migrate             = Migrate()
bcrypt              = Bcrypt()
csrf_protect        = CSRFProtect()
debug_toolbar       = DebugToolbarExtension()
flask_static_digest = FlaskStaticDigest()
session_store       = Session()
login_manager       = LoginManager()
mail                = Mail()
