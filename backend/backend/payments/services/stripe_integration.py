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

    def create_subscription(
        self,
        price_id: str,
        customer_id: str,
        tenant_id: str,
        user_id: str,
        code: str,
        trial_end: int = None,
    ):
        return self._stripe.Subscription.create(
            customer=customer_id,
            items=[{"price": price_id}],
            expand=["latest_invoice.payment_intent"],
            metadata={"tenant_id": tenant_id, "user_id": user_id},
            discounts=[
                {"coupon": code},
            ],
            trial_period_days=trial_end,
        )

    def set_default_payment_method(self, payment_method_id, customer_id):
        payment_method = self._stripe.PaymentMethod.attach(
            payment_method_id, customer=customer_id
        )
        return self._stripe.Customer.modify(
            customer_id,
            invoice_settings={"default_payment_method": payment_method.id},
        )

    def get_subscription(self, subscription_id: str):
        return self._stripe.Subscription.retrieve(subscription_id)

    def cancel_subscription(self, subscription_id: str, cancel: bool):
        return self._stripe.Subscription.modify(
            subscription_id, cancel_at_period_end=cancel
        )

    def update_subscription(self, subscription_id: str, price_id: str, code: str):
        subscription = self.get_subscription(subscription_id=subscription_id)
        sub_item = subscription["items"]["data"][0]
        return self._stripe.Subscription.modify(
            subscription_id,
            items=[{"id": sub_item.id, "price": price_id}],
            discounts=[{"coupon": code}],
            proration_behavior="always_invoice",
        )

    def preview_subscription(
        self, price_id: str, subscription_id: str, customer_id: str, code: str
    ):
        subscription = self.get_subscription(subscription_id)
        sub_item = subscription["items"]["data"][0]
        return self._stripe.Invoice.create_preview(
            customer=customer_id,
            subscription=subscription.id,
            subscription_details={
                "items": [{"id": sub_item.id, "price": price_id}],
                "proration_behavior": "always_invoice",
            },
            discounts=[{"coupon": code}],
        )

    def setup_intent(self, customer_id: str, user_id: str, tenant_id: str):
        return self._stripe.SetupIntent.create(
            customer=customer_id,
            metadata={"user_id": user_id, "tenant_id": tenant_id},
            payment_method_types=["card"],
            usage="off_session",
        )

    def delete_subscription(self, subscription_id: str):
        return self._stripe.Subscription.delete(subscription_id)

    def create_invoice_preview(self, price_id: str, code: str):
        return self._stripe.Invoice.create_preview(
            preview_mode="next",
            subscription_details={"items": [{"price": price_id, "quantity": 1}]},
            discounts=[{"coupon": code}],
        )
