from flask import Flask
from backend.config import Config
from flask_cors import CORS
import logging
from backend.utilities.api import api

from backend.extensions import db, migrate, mail, redis_client, limiter, toolbar

from backend.utilities.celery_utils import celery_init_app
from backend.utilities.error_handlers import register_error_handlers

logger = logging.getLogger(__name__)


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    app.config.from_prefixed_env()

    celery_init_app(app)
    db.init_app(app)
    migrate.init_app(app, db)
    limiter.init_app(app)
    mail.init_app(app)
    redis_client.init_app(app)
    toolbar.init_app(app)

    cors_configurations(app)
    blueprints_configurations(app)
    api.init_app(app)
    register_error_handlers(app)

    return app


def blueprints_configurations(app):
    from backend.user.routes import auth_route, profile_route
    from backend.budget.routes import budget_routes
    from backend.payments.routes import payments_route, webhook
    from backend.scenario_engine.routes import scenario
    from backend.portfolio.routes import property
    from backend.snapshot_generator.routes import snapshot
    from backend.budget.routes import basiq_routes
    from backend.budget.routes import webook_routes

    app.register_blueprint(auth_route.auth_bp)
    app.register_blueprint(profile_route.profile_bp)
    app.register_blueprint(budget_routes.budget_bp)
    app.register_blueprint(payments_route.bp)
    app.register_blueprint(webhook.bp)
    app.register_blueprint(scenario.scenario_bp)
    app.register_blueprint(property.property_bp)
    app.register_blueprint(snapshot.portfolio_snapshot_bp)
    app.register_blueprint(basiq_routes.basiq_bp)
    app.register_blueprint(webook_routes.webhook_bp)


def cors_configurations(app):
    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": Config.CORS_ORIGINS,
                "methods": Config.CORS_METHODS,
                "allow_headers": Config.CORS_ALLOW_HEADERS,
                "supports_credentials": Config.CORS_SUPPORTS_CREDENTIALS,
                "expose_headers": Config.CORS_EXPOSE_HEADERS,
            }
        },
        origins=Config.CORS_ORIGINS,
        methods=Config.CORS_METHODS,
        allow_headers=Config.CORS_ALLOW_HEADERS,
        supports_credentials=Config.CORS_SUPPORTS_CREDENTIALS,
    )
