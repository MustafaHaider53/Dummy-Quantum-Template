class Config:
    SECRET_KEY = "insecure-6zb8xbx0u)ae=1&^4pmijlx$wq_3ibh_9!qe&6gh94+zoa#oy@"
    SQLALCHEMY_DATABASE_URI = "sqlite:///app.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    REDIS_URL = "redis://*****:6379/0"
    CACHE_TYPE = "redis"
    CACHE_DEFAULT_TIMEOUT = 300  # Fixed spelling
    CACHE_KEY_PREFIX = "flask_"   # Fixed spelling