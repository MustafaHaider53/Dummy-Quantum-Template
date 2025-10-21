# backend/user/config.py
import os
from datetime import timedelta

class Config:
    # Core Flask Configuration
    SECRET_KEY = os.environ.get('SECRET_KEY') or "insecure-6zb8xbx0u)ae=1&^4pmijlx$wq_3ibh_9!qe&6gh94+zoa#oy@"
    
    # Database Configuration
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or "sqlite:///app.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {
        'pool_pre_ping': True,
        'pool_recycle': 300,
        'pool_timeout': 20,
        'max_overflow': 0
    }
    
    # Security Configuration
    BCRYPT_LOG_ROUNDS = int(os.environ.get('BCRYPT_LOG_ROUNDS', 12))
    PASSWORD_RESET_TOKEN_EXPIRES = timedelta(minutes=10)
    
    # Logging Configuration
    LOG_LEVEL = os.environ.get('LOG_LEVEL', 'INFO')
    LOG_FORMAT = '%(asctime)s %(levelname)s %(name)s %(message)s'
    
    # API Configuration
    API_VERSION = 'v1'
    API_TITLE = 'Authentication API'
    API_DESCRIPTION = 'Simplified Authentication Service for Testing'
    
    # Swagger Configuration
    SWAGGER_UI_DOC_EXPANSION = 'list'
    SWAGGER_UI_OPERATION_ID = True
    SWAGGER_UI_REQUEST_DURATION = True
    RESTX_VALIDATE = True
    RESTX_MASK_SWAGGER = False