from flask import Blueprint, request
from ..controllers.scenario import create_scenario
from ..schema.scenario import ScenarioCreate

from backend.user.middleware.auth_middleware import login_required

scenario_bp = Blueprint("scenario", __name__, url_prefix="/api/v1")


@scenario_bp.route("/scenario", methods=["POST"])
@login_required
def add_scenario():
    scenario = create_scenario(ScenarioCreate.model_validate(request.json))
    return {"scenario": scenario.dict()}, 201
