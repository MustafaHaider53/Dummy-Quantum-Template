import os
from datetime import timedelta
import redis
from backend import settings


class Config:
    # Core Flask Configuration
    SECRET_KEY = settings.SECRET_KEY
    ALGORITHM = settings.ALGORITHM

    # Database Configuration
    SQLALCHEMY_DATABASE_URI = settings.SQLALCHEMY_DATABASE_URI
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_pre_ping": True,
        "pool_recycle": 300,
        "pool_timeout": 20,
        "max_overflow": 0,
    }
    # Database Query Monitoring
    SQLALCHEMY_ECHO = True

    # Security Configuration
    BCRYPT_LOG_ROUNDS = settings.BCRYPT_LOG_ROUNDS
    PASSWORD_RESET_TOKEN_EXPIRES = timedelta(
        minutes=settings.PASSWORD_RESET_TOKEN_EXPIRES
    )  # Updated to 30 minutes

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

    # TODO: To be optimized
    ########### Redis Config ############
    REDIS_URL = settings.REDIS_URL
    SESSION_TYPE = "redis"
    SESSION_PERMANENT = True
    SESSION_USE_SIGNER = True
    SESSION_COOKIE_SECURE = False  # Set to True in production with HTTPS
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "None"  # Required for cross-origin requests
    SESSION_COOKIE_DOMAIN = None  # Allow all domains
    PERMANENT_SESSION_LIFETIME = timedelta(hours=settings.PERMANENT_SESSION_LIFETIME)
    SESSION_REDIS = redis.from_url(REDIS_URL)

    ############# Celery Configuration #############
    CELERY_BROKER_URL = settings.CELERY_BROKER_URL
    CELERY_RESULT_BACKEND = settings.CELERY_RESULT_BACKEND
    CELERY_ACCEPT_CONTENT = ["json"]
    CELERY_TASK_SERIALIZER = "json"
    CELERY_RESULT_SERIALIZER = "json"
    CELERY_TIMEZONE = "UTC"

    # Celery configuration dictionary
    CELERY = {
        "broker_url": CELERY_BROKER_URL,
        "result_backend": CELERY_RESULT_BACKEND,
        "task_ignore_result": True,
        "accept_content": CELERY_ACCEPT_CONTENT,
        "task_serializer": CELERY_TASK_SERIALIZER,
        "result_serializer": CELERY_RESULT_SERIALIZER,
        "timezone": CELERY_TIMEZONE,
    }

    ############# Email Configuration (Twilio SendGrid) #############
    # SendGrid API Key (required for email sending)
    SENDGRID_API_KEY = os.environ.get("SENDGRID_API_KEY")

    # Email settings
    MAIL_DEFAULT_SENDER = settings.MAIL_DEFAULT_SENDER
    MAIL_SENDER_NAME = settings.MAIL_SENDER_NAME
    EMAIL_VERIFICATION_EXPIRY = timedelta(minutes=settings.EMAIL_VERIFICATION_EXPIRY)

    ########### Basiq Integration Configuration ##########
    BASIQ_API_KEY = settings.BASIQ_API_KEY
    OPENAI_API_KEY = settings.OPENAI_API_KEY

    # CORS Configuration
    CORS_ORIGINS = settings.CORS_ORIGINS

    # CORS settings
    CORS_METHODS = ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"]
    CORS_ALLOW_HEADERS = [
        "Content-Type",
        "Authorization",
        "X-Requested-With",
        "Accept",
        "Origin",
    ]
    CORS_EXPOSE_HEADERS = ["Content-Type", "Authorization", "Set-Cookie"]
    CORS_SUPPORTS_CREDENTIALS = True

    # Rate Limiting Configuration
    RATELIMIT_DEFAULT = "5000 per day"
    RATELIMIT_STORAGE_URI = REDIS_URL
    RATELIMIT_STRATEGY = "fixed-window"

    # Debug Toolbar Configuration
    DEBUG_TB_ENABLED = settings.DEBUG_TB_ENABLED
    DEBUG_TB_INTERCEPT_REDIRECTS = settings.DEBUG_TB_INTERCEPT_REDIRECTS
    DEBUG_TB_TEMPLATE_EDITOR_ENABLED = settings.DEBUG_TB_TEMPLATE_EDITOR_ENABLED
    DEBUG_TB_PROFILER_ENABLED = settings.DEBUG_TB_PROFILER_ENABLED
    DEBUG_TB_PANELS = settings.DEBUG_TB_PANELS

    # Stripe
    STRIPE_SECRET_KEY = settings.STRIPE_SECRET_KEY
    STRIPE_PUBLISHABLE_KEY = settings.STRIPE_PUBLISHABLE_KEY
    STRIPE_WEBHOOK_SECRET = settings.STRIPE_WEBHOOK_SECRET

    # Email Template Configuration
    USER_INVITE_URL = settings.USER_INVITE_URL
    FRONTEND_BASE_URL = settings.FRONTEND_BASE_URL
