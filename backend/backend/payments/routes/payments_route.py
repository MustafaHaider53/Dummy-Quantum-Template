from flask import Blueprint, request
from backend.utilities.api import api, json_response as _
from flask_restx import Resource
from backend.user.middleware.auth_middleware import login_required, login
from backend.utilities.exceptions import CustomException

from backend.payments.controllers.payments_controller import (
    get_config,
    handle_subscription,
    preview_subscription,
    get_subscription,
    setup_intent,
)
from backend.extensions import db
from backend.utilities.permissions import permission_required


# from backend.config import Config
from backend.payments.schema.payments import (
    HandleSubscription,
    SubscriptionPreview,
)
from flask import g

bp = Blueprint("payments", __name__, url_prefix="/api/v1")
ns = api.namespace("/api/v1/payments", description="Payments operations")  # noqa: F811

api.add_namespace(ns)


@ns.route("/get_config")
class PaymentsResource(Resource):
    @ns.doc("get_config")
    @login
    def get(self):
        """Create a new expense"""
        subscription = g.tenant.subscription if hasattr(g, "tenant") else None
        return _(get_config(subscription=subscription), 200)


@ns.route("/customer")
class CustomerResource(Resource):
    @login_required
    def get(self):
        return _(g.user.get_customer_info(), 200)


@ns.route("/subscription")
class SubscriptionResource(Resource):
    @login_required
    @permission_required("manage_subscription", db.session)
    def post(self):
        data = request.get_json()
        data = HandleSubscription(**data)
        return _(
            handle_subscription(**data.model_dump(), user=g.user, tenant=g.tenant),
            200,
        )

    @login_required
    def get(self):
        subscription = g.tenant.subscription
        if not subscription:
            raise CustomException("No active subscirption found", 200)
        return _(
            get_subscription(subscription_id=subscription.subscription_id),
            200,
        )


@ns.route("/preview")
class SubscriptionPreviewResource(Resource):
    @login_required
    @permission_required("preview_invoice", db.session)
    def patch(self):
        data = SubscriptionPreview(**request.get_json())
        return _(
            preview_subscription(**data.model_dump(), tenant=g.tenant, user=g.user), 200
        )


@ns.route("/setup_card")
class SetupIntentResource(Resource):
    @login_required
    @permission_required("setup_card", db.session)
    def post(self):
        return _(setup_intent(g.tenant, g.user), 200)
