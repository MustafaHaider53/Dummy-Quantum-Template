from flask import Blueprint, request
from backend.utilities.api import api, json_response as _
from flask_restx import Resource

from backend.config import config

import stripe

bp = Blueprint("payments", __name__, url_prefix="/api/v1")
ns = api.namespace("/api/v1/payments", description="Payments operations")  # noqa: F811

api.add_namespace(ns)


@ns.route("/webhook")
class WebhookResource(Resource):
    def post(self):
        webhook_secret = config.STRIPE_WEBHOOK_SECRET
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
                return e
            event_type = event["type"]
        else:
            data = request_data["data"]
            event_type = request_data["type"]

        data_object = data["object"]

        if event_type == "invoice.payment_succeeded":
            if data_object["billing_reason"] == "subscription_create":
                # The subscription automatically activates after successful payment
                # Set the payment method used to pay the first invoice
                # as the default payment method for that subscription
                subscription_id = data_object["subscription"]
                payment_intent_id = data_object["payment_intent"]

                # Retrieve the payment intent used to pay the subscription
                payment_intent = stripe.PaymentIntent.retrieve(payment_intent_id)

                # Set the default payment method
                stripe.Subscription.modify(
                    subscription_id,
                    default_payment_method=payment_intent.payment_method,
                )

                print(
                    "Default payment method set for subscription:"
                    + payment_intent.payment_method
                )
        elif event_type == "invoice.payment_failed":
            # If the payment fails or the customer does not have a valid payment method,
            # an invoice.payment_failed event is sent, the subscription becomes past_due.
            # Use this webhook to notify your user that their payment has
            # failed and to retrieve new card details.
            # print(data)
            print("Invoice payment failed: %s", event.id)

        elif event_type == "invoice.finalized":
            # If you want to manually send out invoices to your customers
            # or store them locally to reference to avoid hitting Stripe rate limits.
            # print(data)
            print("Invoice finalized: %s", event.id)

        elif event_type == "customer.subscription.deleted":
            # handle subscription cancelled automatically based
            # upon your subscription settings. Or if the user cancels it.
            # print(data)
            print("Subscription canceled: %s", event.id)

        return _("Event processed", {"status": "success"})
