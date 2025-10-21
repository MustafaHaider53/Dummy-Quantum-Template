from flask import Blueprint, request, jsonify
from ...user.middleware.auth_middleware import login_required
from backend.budget.controllers.budgeting import Budgeting
from ..controllers.scenario import (
    create_scenario,
    get_scenario,
    get_user_scenarios,
    update_scenario,
    delete_scenario,
    add_scenario_response,
    get_scenario_responses,
    calculate_scenario_results,
    compare_scenarios,
    get_comprehensive_comparison,
    get_metric_comparison,
)
from ..schema.scenario import ScenarioCreate, ScenarioUpdate, ScenarioResponseCreate

scenario_bp = Blueprint("scenario", __name__, url_prefix="/api/v1")


@scenario_bp.route("/scenarios", methods=["POST"])
@login_required
def create_scenario_route():
    try:
        data = request.get_json()
        scenario_data = ScenarioCreate(**data)
        scenario = create_scenario(scenario_data)
        return jsonify(scenario.dict()), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios", methods=["GET"])
@login_required
def get_scenarios_route():
    """Get all scenarios for the current user"""
    try:
        user_id = Budgeting.get_target_user_id()
        scenarios = get_user_scenarios(user_id)
        return jsonify([scenario.dict() for scenario in scenarios]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/<scenario_id>", methods=["GET"])
@login_required
def get_scenario_route(scenario_id):
    """Get a specific scenario"""
    try:
        scenario = get_scenario(scenario_id)
        if not scenario:
            return jsonify({"error": "Scenario not found"}), 404
        return jsonify(scenario.dict()), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/<scenario_id>", methods=["PUT"])
@login_required
def update_scenario_route(scenario_id):
    """Update a scenario"""
    try:
        data = request.get_json()
        scenario_data = ScenarioUpdate(**data)
        scenario = update_scenario(scenario_id, scenario_data)
        if not scenario:
            return jsonify({"error": "Scenario not found"}), 404
        return jsonify(scenario.dict()), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/<scenario_id>", methods=["DELETE"])
@login_required
def delete_scenario_route(scenario_id):
    """Delete a scenario"""
    try:
        success = delete_scenario(scenario_id)
        if not success:
            return jsonify({"error": "Scenario not found"}), 404
        return jsonify({"message": "Scenario deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/<scenario_id>/responses", methods=["POST"])
@login_required
def add_scenario_response_route(scenario_id):
    """Add a response to a scenario"""
    try:
        data = request.get_json()
        response_data = ScenarioResponseCreate(**data)
        response = add_scenario_response(scenario_id, response_data)
        if not response:
            return jsonify({"error": "Scenario not found"}), 404
        return jsonify(response.dict()), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/<scenario_id>/responses", methods=["GET"])
@login_required
def get_scenario_responses_route(scenario_id):
    """Get all responses for a scenario"""
    try:
        responses = get_scenario_responses(scenario_id)
        return jsonify([response.dict() for response in responses]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/<scenario_id>/calculate", methods=["GET"])
@login_required
def calculate_scenario_route(scenario_id):
    try:
        results = calculate_scenario_results(scenario_id=scenario_id)
        return jsonify(results), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route(
    "/scenarios/<scenario_id>/properties/<property_id>/calculate", methods=["GET"]
)
@login_required
def calculate_scenario_property_route(scenario_id, property_id):
    try:
        results = calculate_scenario_results(
            scenario_id=scenario_id, property_id=property_id
        )
        return jsonify(results), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/compare", methods=["POST"])
@login_required
def compare_scenarios_route():
    try:
        data = request.get_json()
        scenario_ids = data.get("scenario_ids", [])
        property_ids = data.get("property_ids", None)
        term_years = data.get("term_years", 30)

        results = compare_scenarios(scenario_ids, property_ids, term_years)
        return jsonify(results), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/comprehensive-comparison", methods=["POST"])
@login_required
def comprehensive_comparison_route():
    try:
        data = request.get_json()
        scenario_ids = data.get("scenario_ids", [])
        property_ids = data.get("property_ids", None)
        term_years = data.get("term_years", 30)

        results = get_comprehensive_comparison(scenario_ids, property_ids, term_years)
        return jsonify(results), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/metric-comparison", methods=["POST"])
@login_required
def metric_comparison_route():
    """Get specific metric comparison across scenarios"""
    try:
        data = request.get_json()
        scenario_ids = data.get("scenario_ids", [])
        metric_type = data.get("metric_type")
        property_ids = data.get("property_ids", None)
        term_years = data.get("term_years", 30)

        if not metric_type:
            return jsonify({"error": "metric_type is required"}), 400

        results = get_metric_comparison(
            scenario_ids, metric_type, property_ids, term_years
        )
        return jsonify(results), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/<scenario_id>/responses/<response_id>", methods=["GET"])
@login_required
def get_scenario_response_route(scenario_id, response_id):
    """Get a specific response by ID"""
    try:
        # You'll need to add this function to your controller imports
        from ..controllers.scenario import get_scenario_response

        response = get_scenario_response(response_id)
        if not response:
            return jsonify({"error": "Response not found"}), 404
        return jsonify(response.dict()), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route("/scenarios/<scenario_id>/responses/<response_id>", methods=["PUT"])
@login_required
def update_scenario_response_route(scenario_id, response_id):
    try:
        from ..controllers.scenario import update_scenario_response

        data = request.get_json()
        response_data = ScenarioResponseCreate(**data)
        response = update_scenario_response(response_id, response_data)
        if not response:
            return jsonify({"error": "Response not found"}), 404
        return jsonify(response.dict()), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@scenario_bp.route(
    "/scenarios/<scenario_id>/responses/<response_id>", methods=["DELETE"]
)
@login_required
def delete_scenario_response_route(scenario_id, response_id):
    try:
        from ..controllers.scenario import delete_scenario_response

        success = delete_scenario_response(response_id)
        if not success:
            return jsonify({"error": "Response not found"}), 404
        return jsonify({"message": "Response deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400
