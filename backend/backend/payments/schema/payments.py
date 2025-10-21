from pydantic import BaseModel, model_validator
from typing import Annotated, Optional
from pydantic.types import StringConstraints
from backend.utilities.exceptions import CustomException


class HandleSubscription(BaseModel):
    price_id: Annotated[Optional[str], StringConstraints(strip_whitespace=True)] = None
    payment_method: Annotated[
        Optional[str], StringConstraints(strip_whitespace=True)
    ] = None
    cancel_at_period_end: Optional[bool] = None
    code: Optional[str] = None

    @model_validator(mode="after")
    def validate_fields(self):
        if all(
            x is None
            for x in [self.price_id, self.payment_method, self.cancel_at_period_end]
        ):
            raise CustomException(
                "Either price_id, payment_method, code or cancel must be provided", 400
            )
        if self.cancel_at_period_end and any(
            [self.price_id, self.payment_method, self.code]
        ):
            raise CustomException(
                "when cancel_at_period_end is true, price_id payment_method and code must be None",
                400,
            )
        return self

    class Config:
        json_schema_extra = {
            "example": {
                "price_id": "price_1234567890",
                "payment_method": "pm_1234567890",
                "cancel_at_period_end": False,
            }
        }


class SubscriptionPreview(BaseModel):
    price_id: str
    code: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "price_id": "price_1234567890",
                "payment_method": "pm_1234567890",
            }
        }
