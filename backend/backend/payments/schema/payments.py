from pydantic import BaseModel, model_validator
from typing import Annotated, Optional
from pydantic.types import StringConstraints
from backend.utilities.exceptions import CustomException


class CreateSubscription(BaseModel):
    price_id: Annotated[Optional[str], StringConstraints(strip_whitespace=True)] = None
    payment_method: Annotated[
        Optional[str], StringConstraints(strip_whitespace=True)
    ] = None

    @model_validator(mode="after")
    def validate_fields(self):
        if not any([self.price_id, self.payment_method]):
            raise CustomException(
                "Either price_id or payment_method must be provided", 400
            )
        return self

    class Config:
        json_schema_extra = {
            "example": {
                "price_id": "price_1234567890",
                "payment_method": "pm_1234567890",
            }
        }
