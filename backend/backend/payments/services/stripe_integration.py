from backend.config import Config
import stripe
from backend.utilities.error_handlers import CatchExcAndRaiseCustomException


class StripeClient(metaclass=CatchExcAndRaiseCustomException):
    __api_key = Config.STRIPE_SECRET_KEY
    __publishable_key = Config.STRIPE_PUBLISHABLE_KEY

    def __init__(self):
        self._stripe = stripe
        self._stripe.api_key = self.__api_key

    def get_config(self):
        prices = self._stripe.Price.list(
            active=True,
            expand=["data.product"],
        )
        return {"publishable_key": self.__publishable_key, "prices": prices.data}

    def create_customer(self, email: str):
        return self._stripe.Customer.create(email=email)

    def get_customer(self, customer_id: str):
        return self._stripe.Customer.retrieve(customer_id)

    def create_subscription(self, price_id, customer_id):
        return self._stripe.Subscription.create(
            customer=customer_id,
            items=[{"price": price_id}],
        )

    def set_default_payment_method(self, payment_method_id, customer_id):
        payment_method = self._stripe.PaymentMethod.attach(
            payment_method_id, customer=customer_id
        )
        return self._stripe.Customer.modify(
            customer_id,
            invoice_settings={"default_payment_method": payment_method.id},
        )
