from flask_restx import Api
from pydantic import ValidationError

class CustomAPI(Api):
    def handle_error(self, e):
        # Exception handling for Pydantic ValidationError
        if isinstance(e, ValidationError):
            return e.json(), 400
        return super().handle_error(e)