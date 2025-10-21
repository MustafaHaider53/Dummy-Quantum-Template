from flask import Blueprint, request
from backend.utilities.api import api, json_response as _
from flask_restx import Resource
from backend.user.middleware.auth_middleware import login_required
from backend.utilities.exceptions import CustomException

from ..controllers.property import (
    create_property,
    update_property,
    delete_property,
    list_properties,
    get_property,
)
from ..schema.property import PropertyCreate, PropertyUpdate
from backend.utilities.api import api

property_bp = Blueprint("property", __name__, url_prefix="/api/v1")
ns = api.namespace("/api/v1/property", description="Property operations")  # noqa: F811

api.add_namespace(ns)


@ns.route("/property")
class PropertyResource(Resource):
    @ns.doc("create_property")
    @login_required
    def post(self):
        """Create a new property"""
        property_data = create_property(PropertyCreate.model_validate(request.json))
        return _(property_data.dict(), 201)

    @ns.doc("list_properties")
    @login_required
    def get(self):
        """Get all properties"""
        properties = list_properties()
        return _([property.model_dump() for property in properties], 200)


@ns.route("/property/<string:property_id>")
class PropertyDetailResource(Resource):
    @ns.doc("get_property")
    @login_required
    def get(self, property_id):
        """Get a property by ID"""
        result = get_property(str(property_id))
        return _(result.dict(), 200)

    @ns.doc("update_property")
    @login_required
    def patch(self, property_id):
        """Update a property"""
        property_data = update_property(
            property_id, PropertyUpdate.model_validate(request.json)
        )
        return _(property_data.model_dump(), 200)

    @ns.doc("delete_property")
    @login_required
    def delete(self, property_id):
        """Delete a property"""
        delete_property(property_id)
        return _({}, 204)