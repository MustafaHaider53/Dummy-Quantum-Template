import os
from datetime import timedelta
import redis


class Config:
    # Core Flask Configuration
    SECRET_KEY = (
        os.environ.get("SECRET_KEY")
        or "insecure-6zb8xbx0u)ae=1&^4pmijlx$wq_3ibh_9!qe&6gh94+zoa#oy@"
    )

    # Database Configuration
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABASE_URL") or "sqlite:///app.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_pre_ping": True,
        "pool_recycle": 300,
        "pool_timeout": 20,
        "max_overflow": 0,
    }

    # Security Configuration
    BCRYPT_LOG_ROUNDS = int(os.environ.get("BCRYPT_LOG_ROUNDS", 12))
    PASSWORD_RESET_TOKEN_EXPIRES = timedelta(minutes=30)  # Updated to 30 minutes

    # Logging Configuration
    LOG_LEVEL = os.environ.get("LOG_LEVEL", "INFO")
    LOG_FORMAT = "%(asctime)s %(levelname)s %(name)s %(message)s"

    # API Configuration
    API_VERSION = "v1"
    API_TITLE = "Authentication API"
    API_DESCRIPTION = "Simplified Authentication Service for Testing"

    # Swagger Configuration
    SWAGGER_UI_DOC_EXPANSION = "list"
    SWAGGER_UI_OPERATION_ID = True
    SWAGGER_UI_REQUEST_DURATION = True
    RESTX_VALIDATE = True
    RESTX_MASK_SWAGGER = False

    ########### Redis Config ############
    REDIS_URL = os.environ.get("REDIS_URL") or "redis://localhost:6379/0"
    SESSION_TYPE = "redis"
    SESSION_PERMANENT = True
    SESSION_USE_SIGNER = True
    SESSION_COOKIE_SECURE = False  # Set to True in production with HTTPS
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "None"  # Required for cross-origin requests
    SESSION_COOKIE_DOMAIN = None  # Allow all domains
    PERMANENT_SESSION_LIFETIME = timedelta(hours=1)
    SESSION_REDIS = redis.from_url(REDIS_URL)

    ############# Celery Configuration #############
    CELERY_BROKER_URL = os.environ.get("CELERY_BROKER_URL", "redis://localhost:6379/1")
    CELERY_RESULT_BACKEND = os.environ.get(
        "CELERY_RESULT_BACKEND", "redis://localhost:6379/2"
    )
    CELERY_ACCEPT_CONTENT = ["json"]
    CELERY_TASK_SERIALIZER = "json"
    CELERY_RESULT_SERIALIZER = "json"
    CELERY_TIMEZONE = "UTC"

    ############# Email Configuration (Twilio SendGrid) #############
    # SendGrid API Key (required for email sending)
    SENDGRID_API_KEY = (
        "SG.s3_uFR56S7WNwx4wWNUUIA.sB_Zf5UrpjMnGg_wKUmmW2VWnSIFgAWhF37_muBgP68"
    )

    # Email settings
    MAIL_DEFAULT_SENDER = os.environ.get(
        "MAIL_DEFAULT_SENDER", "nick@quantumbuyersagents.com"
    )
    MAIL_SENDER_NAME = os.environ.get("MAIL_SENDER_NAME", "Quantum Agents")
    EMAIL_VERIFICATION_EXPIRY = timedelta(minutes=30)

    ########### OpenAI Configuration #############
    OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY", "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")

    ########### Basiq Integration Configuration ##########
    BASIQ_API_KEY = os.environ.get("BASIQ_API_KEY", "NTNhOWYwYmYtMmMxNS00NDUzLWI0ZjQtY2RiNTU1NjI4NDk0OjJhOTc4YTg5LTJmNGItNGJlYS1hNmIwLTk1YzhhMjcwODA3Mg==")