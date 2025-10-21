import logging
from backend.payments.services.stripe_integration import StripeClient
from backend.user.models import User
from backend.payments.models import Subscription  # noqa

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
    price_id: str = None,
    payment_method: str = None,
):
    response = []
    if price_id:
        stripe.create_subscription(price_id=price_id, customer_id=user.customer)
        response.append("Subscription created")
    if payment_method:
        stripe.set_default_payment_method(payment_method, user.customer)
        response.append("Payment method set")
    return response
