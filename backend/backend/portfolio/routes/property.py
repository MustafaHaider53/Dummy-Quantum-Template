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


@ns.route("")
class PropertyResource(Resource):
    @ns.doc("create_property")
    @login_required
    def post(self):
        """Create a new property"""
        data = PropertyCreate(**request.get_json())
        property_data = create_property(data)
        return _(property_data.model_dump(mode="json"), 201)

    @ns.doc("list_properties")
    @login_required
    def get(self):
        """Get all properties"""
        properties = list_properties()
        return _([prop.model_dump(mode="json") for prop in properties], 200)


@ns.route("/<string:property_id>")
class PropertyDetailResource(Resource):
    @ns.doc("get_property")
    @login_required
    def get(self, property_id):
        """Get a property by ID"""
        result = get_property(property_id)
        return _(result.model_dump(mode="json"), 200)

    @ns.doc("update_property")
    @login_required
    def patch(self, property_id):
        """Update a property"""
        data = PropertyUpdate(**request.get_json())
        property_data = update_property(property_id, data)  # pass object
        return _(property_data.model_dump(mode="json"), 200)

    @ns.doc("delete_property")
    @login_required
    def delete(self, property_id):
        """Delete a property"""
        delete_property(property_id)
        return _({}, 204)