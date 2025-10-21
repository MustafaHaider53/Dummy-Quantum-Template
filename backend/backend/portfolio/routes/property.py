from flask import Blueprint, request
from ..controllers.property import (
    create_property,
    update_property,
    delete_property,
    list_properties,
    get_property,
)
from backend.user.middleware.auth_middleware import login_required
from ..schema.property import PropertyCreate, PropertyUpdate

property_bp = Blueprint("property", __name__, url_prefix="/api/v1")


@property_bp.route("/property", methods=["POST"])
@login_required
def add_property():
    property = create_property(PropertyCreate.model_validate(request.json))
    return {"property": property.dict()}, 201


@property_bp.get("/property/<string:property_id>")
@login_required
def get_propertys(property_id):
    result = get_property(str(property_id))
    return result.dict()


@property_bp.route("/property/<string:property_id>", methods=["PATCH"])
@login_required
def update_property_route(property_id):
    property_data = update_property(
        property_id, PropertyUpdate.model_validate(request.json)
    )
    return {"property": property_data.model_dump()}, 200


@property_bp.route("/property/<string:property_id>", methods=["DELETE"])
@login_required
def delete_property_route(property_id):
    delete_property(property_id)
    return {}, 204


@property_bp.route("/property", methods=["GET"])
@login_required
def get_properties_route():
    properties = list_properties()
    return {"properties": [property.model_dump() for property in properties]}, 200
