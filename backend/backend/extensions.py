from flask_bcrypt import Bcrypt
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy
from flask_redis import FlaskRedis
from flask_mail import Mail
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from flask_debugtoolbar import DebugToolbarExtension

db = SQLAlchemy()
redis_client = FlaskRedis()
migrate = Migrate()
bcrypt = Bcrypt()
mail = Mail()
limiter = Limiter(get_remote_address)
toolbar = DebugToolbarExtension()

# TODO: To be integrated
