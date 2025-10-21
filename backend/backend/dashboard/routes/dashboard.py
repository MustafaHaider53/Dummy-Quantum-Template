from flask import Blueprint, request
from flask_restx import Resource, fields
import logging
from backend.utilities.api import api, json_response as _
from ...user.middleware.auth_middleware import login_required
from ..controllers.dashboard import DashboardController
from ..swagger_model.dashboard import (
    dashboard_summary_model,
    error_model
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

dashboard_bp = Blueprint("dashboard", __name__, url_prefix="/api/v1")
dashboard_ns = api.namespace("/api/v1/dashboard", description="Dashboard operations")

api.models[dashboard_summary_model.name] = dashboard_summary_model
api.models[error_model.name] = error_model

api.add_namespace(dashboard_ns)



@dashboard_ns.route("/summary")
class DashboardSummaryResource(Resource):
    @dashboard_ns.doc("get_dashboard_summary")
    @login_required
    @dashboard_ns.response(200, "Dashboard summary retrieved successfully", dashboard_summary_model)
    @dashboard_ns.response(401, "Unauthorized", error_model)
    @dashboard_ns.response(500, "Internal server error", error_model)
    def get(self):
        try:
            result = DashboardController.get_dashboard_data()
            return _(result, 200)
        except Exception as e:
            logger.error(f"Error fetching dashboard summary: {str(e)}")
            return _({"error": "Failed to fetch dashboard summary"}, 500)