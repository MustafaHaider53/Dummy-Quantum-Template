from flask import Blueprint, request
from backend.utilities.api import api, json_response as _
from flask_restx import Resource
from backend.config import Config
from backend.utilities.exceptions import CustomException
import stripe
from backend.extensions import db
from backend.user.models import Tenant
from backend.payments.models import Subscription
from backend.payments.controllers.payments_controller import get_subscription
from datetime import datetime

# Blueprint setup
bp = Blueprint("webhook", __name__, url_prefix="/api/v1")

# API initialization
ns = api.namespace("/api/v1", description="webhook operations")  #  noqa

api.add_namespace(ns)


@ns.route("/webhook")
class WebhookResource(Resource):
    def post(self):
        webhook_secret = Config.STRIPE_WEBHOOK_SECRET
        request_data = request.get_json()

        if webhook_secret:
            # Retrieve the event by verifying the signature using the raw body and secret if webhook signing is configured.
            signature = request.headers.get("stripe-signature")
            try:
                event = stripe.Webhook.construct_event(
                    payload=request.data, sig_header=signature, secret=webhook_secret
                )
                data = event["data"]
            except Exception as e:
                raise CustomException(str(e), 400)
            event_type = event["type"]
        else:
            data = request_data["data"]
            event_type = request_data["type"]

        data_object = data["object"]

        if event_type == "invoice.payment_succeeded":
            if data_object["billing_reason"] == "subscription_create":
                subscription = get_subscription(
                    data_object["parent"]["subscription_details"]["subscription"]
                )
                tenant_id = subscription["metadata"]["tenant_id"]
                user_id = subscription["metadata"]["user_id"]
                subscription = {
                    "subscription_id": subscription["id"],
                    "price_id": subscription["items"]["data"][0]["price"]["id"],
                    "current_period_end": datetime.fromtimestamp(
                        subscription["items"]["data"][0]["current_period_end"]
                    ),
                    "current_period_start": datetime.fromtimestamp(
                        subscription["items"]["data"][0]["current_period_start"]
                    ),
                    "tenant_id": tenant_id,
                    "user_id": user_id,
                    "status": subscription["status"],
                }
                tenant = db.session.query(Tenant).filter(Tenant.id == tenant_id).first()
                tenant.trial_used = True
                db.session.add(Subscription(**subscription))
                db.session.commit()
                return _("Subscription created", 200)

        elif event_type == "customer.subscription.deleted":
            subscription = (
                db.session.query(Subscription)
                .filter(Subscription.subscription_id == data_object["id"])
                .first()
            )
            db.session.delete(subscription)
            db.session.commit()
            print("Subscription canceled: %s", event.id)
        elif event_type == "customer.subscription.updated":
            subscription = (
                db.session.query(Subscription)
                .filter(Subscription.subscription_id == data_object["id"])
                .first()
            )
            if subscription:
                subscription.status = data_object["status"]
                subscription.price_id = data_object["items"]["data"][0]["price"]["id"]
                subscription.current_period_end = datetime.fromtimestamp(
                    data_object["items"]["data"][0]["current_period_end"]
                )
                subscription.current_period_start = datetime.fromtimestamp(
                    data_object["items"]["data"][0]["current_period_start"]
                )
                subscription.tenant_id = data_object["metadata"]["tenant_id"]
                subscription.user_id = data_object["metadata"]["user_id"]
                db.session.commit()
                print("Subscription updated: %s", event.id)
        return _("Event processed", {"status": "success"})
