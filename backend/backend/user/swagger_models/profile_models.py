from flask_restx import Namespace, fields

profile_ns = Namespace("profile", description="Profile operations")


class NullableString(fields.String):
    __schema_type__ = ["string", "null"]
    __schema_example__ = "nullable string"


profile_model = profile_ns.model(
    "ProfileRequest",
    {
        "username": NullableString(
            required=False, description="Username", example="John"
        ),
        "email": NullableString(
            required=False, description="Email", example="john@quantum.com"
        ),
        "password": NullableString(
            required=False, description="Password", example="Secret123!"
        ),
    },
)

profile_response_model = profile_ns.model(
    "ProfileResponse",
    {
        "username": fields.String(description="Username", example="John"),
        "email": fields.String(description="Email", example="john@quantum.com"),
        "password": fields.String(description="Password", example="Secret123!"),
    },
)
