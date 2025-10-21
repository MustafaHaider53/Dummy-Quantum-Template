from .exceptions import CustomException
from flask_restx import Api
from pydantic import ValidationError
from flask import make_response as _
import json
from sqlalchemy.exc import IntegrityError
import re


def json_response(data, status_code):
    # Function to set the content type to application/json for api response
    if not isinstance(data, str):
        data = json.dumps(data)
    response = _(data, status_code)
    response.headers["Content-Type"] = "application/json"
    return response


class CustomAPI(Api):
    def handle_error(self, e):
        # Exception handling for Pydantic ValidationError
        if isinstance(e, ValidationError):
            return json_response(e.json(), 400)
        elif isinstance(e, CustomException):
            return json_response({"message": e.message}, e.status_code)
        elif isinstance(e, IntegrityError):
            if "UNIQUE constraint failed" in e.args[0]:
                match = re.search(r"UNIQUE constraint failed: (\w+)\.(\w+)", e.args[0])
                return json_response(
                    {"message": f"{match.group(2)} already exists"}, 400
                )
        return super().handle_error(e)


api = CustomAPI(
    version="1.0",
    title="Quantum API Documentation",
    description="Quantum API Documentation",
    doc="/docs/",
    default="/api/v1",
    default_label="Authentication Endpoints",
)
