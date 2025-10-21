import logging
from backend.payments.services.stripe_integration import StripeClient
from backend.user.models import User, Tenant
from backend.payments.models import Subscription  # noqa
from backend.utilities.exceptions import CustomException

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# TODO: Haseeb -> Remove all try except blocks and BadRequest etc exception  use CustomException class for raising exceptions

stripe = StripeClient()


def create_customer(user: User):
    """Create a customer if don't have one, otherwise return the existing customer also prevents customers with duplicate emails"""

    if user.customer_id:
        return stripe.get_customer(user.customer_id)
    return stripe.create_customer(user.email)


def get_config():
    return stripe.get_config()


def handle_subscription(
    user: User,
    tenant: Tenant,
    price_id: str = None,
    payment_method: str = None,
    cancel: bool = None,
    code: str = None,
):
    response = {"message": []}
    if payment_method:
        # Set default payment method
        stripe.set_default_payment_method(payment_method, user.customer)
        response["message"].append("Payment method set")
    if price_id:
        # TODO: Haseeb -> Check if the subscription is incomplete and if it is, return the subscription id
        if not tenant.subscription:
            # Create subscription
            response["subscription"] = stripe.create_subscription(
                price_id=price_id,
                customer_id=user.customer,
                tenant_id=tenant.id,
                user_id=user.id,
                code=code,
                trial_end=14 if not tenant.trial_used else None,
            )
            response["message"].append("Subscription created")
        else:
            # Update subscription
            response["subscription"] = stripe.update_subscription(
                subscription_id=tenant.get_subscription.subscription_id,
                price_id=price_id,
                code=code,
            )
            response["message"].append("Subscription updated")
    if cancel is not None:
        # Cancel subscription
        if tenant.get_subscription.status == "trialing":
            if cancel:
                response["subscription"] = stripe.delete_subscription(
                    tenant.get_subscription.subscription_id
                )
        else:
            response["subscription"] = stripe.cancel_subscription(
                tenant.get_subscription.subscription_id, cancel
            )
            response["message"].append("Subscription updated")
    return response


def get_subscription(subscription_id: str):
    return stripe.get_subscription(subscription_id)


def preview_subscription(price_id: str, tenant: Tenant, user: User, code: str):
    subscription = tenant.subscription
    if not subscription:
        return stripe.create_invoice_preview(price_id, code)
    if subscription.price_id == price_id:
        raise CustomException("You're already subscribed to this plan", 400)
    return stripe.preview_subscription(
        price_id, subscription.subscription_id, user.customer, code
    )


def setup_intent(tenant: Tenant, user: User):
    return stripe.setup_intent(user.customer, user.id, tenant.id)
