from flask import Blueprint, request
from backend.utilities.api import api, json_response as _
from flask_restx import Resource
from backend.user.middleware.auth_middleware import login_required
from backend.extensions import db
from backend.payments.controllers.payments_controller import (
    get_config,
    handle_subscription,
)

# from backend.config import Config
from backend.payments.schema.payments import (
    CreateSubscription,
)
from flask import g

bp = Blueprint("payments", __name__, url_prefix="/api/v1")
ns = api.namespace("/api/v1/payments", description="Payments operations")  # noqa: F811

api.add_namespace(ns)


@ns.route("/get_config")
class PaymentsResource(Resource):
    @ns.doc("get_config")
    def get(self):
        """Create a new expense"""
        return _(get_config(), 200)


@ns.route("/customer")
class CustomerResource(Resource):
    @login_required
    def post(self):
        return _(g.user.get_customer_info(), 200)


@ns.route("/subscription")
class SubscriptionResource(Resource):
    @login_required
    def post(self):
        data = request.get_json()
        data = CreateSubscription(**data)
        return _(
            handle_subscription(**data.model_dump(), user=g.user, session=db.session),
            200,
        )


# @ns.route("/subscription/cancel")
# class CancelSubscriptionResource(Resource):
#     @login_required
#     def post(self):
#         return _(cancel_subscription(user=g.user, session=db.session), 200)
