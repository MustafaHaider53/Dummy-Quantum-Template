# -*- coding: utf-8 -*-
"""Application configuration.

Most configuration is set via environment variables.

For local development, use a .env file to set
environment variables.
"""

from environs import Env
import os

BACKEND_DIR = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))

env = Env()
env_fp = f"{BACKEND_DIR}/.env"
print(env_fp)
env.read_env(path=env_fp)


# Fetch env vars
ENV = env.str("FLASK_ENV", default="production")
DEBUG = ENV == "development"
SECRET_KEY = env.str("SECRET_KEY")
BCRYPT_LOG_ROUNDS = env.int("BCRYPT_LOG_ROUNDS", default=13)
PASSWORD_RESET_TOKEN_EXPIRES = env.int("PASSWORD_RESET_TOKEN_EXPIRY_MINUTES")
SQLALCHEMY_TRACK_MODIFICATIONS = False
REDIS_URL = env.str("REDIS_URL")
PERMANENT_SESSION_LIFETIME = env.int("PERMANENT_SESSION_LIFETIME")
CELERY_BROKER_URL = env.str("CELERY_BROKER_URL")
CELERY_RESULT_BACKEND = env.str("CELERY_RESULT_BACKEND")
MAIL_DEFAULT_SENDER = env.str("MAIL_DEFAULT_SENDER")
MAIL_SENDER_NAME = env.str("MAIL_SENDER_NAME")
EMAIL_VERIFICATION_EXPIRY = env.int("EMAIL_VERIFICATION_EXPIRY")
API_VERSION = f"v{env.int('API_VERSION')}"
BASIQ_API_KEY = env.str("BASIQ_API_KEY")
CORS_ORIGINS = env.list("CORS_ORIGINS")
DEBUG_TB_ENABLED = env.bool("DEBUG_TB_ENABLED")
DEBUG_TB_INTERCEPT_REDIRECTS = env.bool("DEBUG_TB_INTERCEPT_REDIRECTS")
DEBUG_TB_TEMPLATE_EDITOR_ENABLED = env.bool("DEBUG_TB_TEMPLATE_EDITOR_ENABLED")
DEBUG_TB_PROFILER_ENABLED = env.bool("DEBUG_TB_PROFILER_ENABLED")
DEBUG_TB_PANELS = env.list("DEBUG_TB_PANELS")
OPENAI_API_KEY = env.str("OPENAI_API_KEY")
ALGORITHM = env.str("ALGORITHM")
STRIPE_PUBLISHABLE_KEY = env.str("STRIPE_PUBLISHABLE_KEY")
STRIPE_SECRET_KEY = env.str("STRIPE_SECRET_KEY")
STRIPE_WEBHOOK_SECRET = env.str("STRIPE_WEBHOOK_SECRET")
if ENV == "production":
    POSTGRES_USER = env.str("POSTGRES_USER")
    POSTGRES_PASSWORD = env.str("POSTGRES_PASSWORD")
    POSTGRES_HOST = env.str("POSTGRES_HOST")
    POSTGRES_PORT = env.str("POSTGRES_PORT")
    POSTGRES_DB = env.str("POSTGRES_DB")
    SQLALCHEMY_DATABASE_URI = f"postgresql://{POSTGRES_USER}:{POSTGRES_PASSWORD}@{POSTGRES_HOST}:{POSTGRES_PORT}/{POSTGRES_DB}"
else:
    SQLALCHEMY_DATABASE_URI = env.str("DATABASE_URL")
