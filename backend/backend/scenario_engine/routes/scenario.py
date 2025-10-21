from flask import Blueprint, request
from flask_restx import Resource, Namespace, fields
from backend.utilities.api import api, json_response as _
from backend.user.middleware.auth_middleware import login_required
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
    calculate_scenario_for_specific_properties,
    
)
from ..schema.scenario import ScenarioCreate, ScenarioUpdate, ScenarioResponseCreate

# Import the ScenarioEngine class directly
from ..controllers.scenario import ScenarioEngine

# Create the namespace first
ns = Namespace("/api/v1/scenarios", description="Scenario operations")

# Define models for API documentation
scenario_assumption_model = ns.model('ScenarioAssumption', {
    'growth_rate': fields.Float(required=True, description='Annual growth rate in percentage'),
    'interest_rate': fields.Float(required=True, description='Interest rate in percentage'),
    'rental_increase_pa': fields.Float(required=True, description='Annual rental increase in percentage'),
    'acquisition_costs': fields.Float(required=True, description='Acquisition costs in percentage'),
    'ba_expenses': fields.Float(required=True, description='Body corporate expenses in percentage'),
    'inflation': fields.Float(description='Inflation rate in percentage')
})

scenario_create_model = ns.model('ScenarioCreate', {
    'name': fields.String(required=True, description='Scenario name'),
    'assumption': fields.Nested(scenario_assumption_model, required=False),
    'property_ids': fields.List(fields.String, description='List of property IDs'),
    'term_years': fields.Integer(description='Term in years for calculation', default=30)
})

scenario_update_model = ns.model('ScenarioUpdate', {
    'name': fields.String(description='Scenario name'),
    'assumption': fields.Nested(scenario_assumption_model, required=False),
    'property_ids': fields.List(fields.String, description='List of property IDs'),
    'term_years': fields.Integer(description='Term in years for calculation')
})

scenario_response_create_model = ns.model('ScenarioResponseCreate', {
    'response_text': fields.String(required=True, description='Response text'),
    'rating': fields.Integer(description='Rating score', min=1, max=5)
})

compare_scenarios_model = ns.model('CompareScenarios', {
    'scenario_ids': fields.List(fields.String, required=True, description='List of scenario IDs to compare'),
    'property_ids': fields.List(fields.String, description='List of property IDs to include'),
    'term_years': fields.Integer(description='Term in years for calculation', default=30)
})

metric_comparison_model = ns.inherit('MetricComparison', compare_scenarios_model, {
    'metric_type': fields.String(required=True, description='Metric type to compare', enum=[
        'portfolio_value', 'passive_income', 'cumulative_cashflow', 'total_debt'
    ])
})


@ns.route("")
class ScenarioResource(Resource):
    @ns.doc("create_scenario")
    @ns.expect(scenario_create_model)
    @login_required
    def post(self):
        """Create a new scenario"""
        try:
            data = ScenarioCreate(**request.get_json())
            scenario = create_scenario(data)
            return _(scenario.dict(), 201)
        except Exception as e:
            return _({"error": str(e)}, 400)

    @ns.doc("list_scenarios")
    @login_required
    def get(self):
        """Get all scenarios for the current user"""
        try:
            user_id = Budgeting.get_target_user_id()
            scenarios = get_user_scenarios(user_id)
            return _([scenario.dict() for scenario in scenarios], 200)
        except Exception as e:
            return _({"error": str(e)}, 400)


@ns.route("/<string:scenario_id>")
class ScenarioDetailResource(Resource):
    @ns.doc("get_scenario")
    @login_required
    def get(self, scenario_id):
        """Get a specific scenario"""
        try:
            scenario = get_scenario(scenario_id)
            if not scenario:
                return _({"error": "Scenario not found"}, 404)
            return _(scenario.dict(), 200)
        except Exception as e:
            return _({"error": str(e)}, 400)

    @ns.doc("update_scenario")
    @ns.expect(scenario_update_model)
    @login_required
    def put(self, scenario_id):
        """Update a scenario"""
        try:
            data = ScenarioUpdate(**request.get_json())
            scenario = update_scenario(scenario_id, data)
            if not scenario:
                return _({"error": "Scenario not found"}, 404)
            return _(scenario.dict(), 200)
        except Exception as e:
            return _({"error": str(e)}, 400)

    @ns.doc("delete_scenario")
    @login_required
    def delete(self, scenario_id):
        """Delete a scenario"""
        try:
            success = delete_scenario(scenario_id)
            if not success:
                return _({"error": "Scenario not found"}, 404)
            return _({"message": "Scenario deleted successfully"}, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)


@ns.route("/<string:scenario_id>/responses")
class ScenarioResponseResource(Resource):
    @ns.doc("add_scenario_response")
    @ns.expect(scenario_response_create_model)
    @login_required
    def post(self, scenario_id):
        """Add a response to a scenario"""
        try:
            data = ScenarioResponseCreate(**request.get_json())
            response = add_scenario_response(scenario_id, data)
            if not response:
                return _({"error": "Scenario not found"}, 404)
            return _(response.dict(), 201)
        except Exception as e:
            return _({"error": str(e)}, 400)

    @ns.doc("get_scenario_responses")
    @login_required
    def get(self, scenario_id):
        """Get all responses for a scenario"""
        try:
            responses = get_scenario_responses(scenario_id)
            return _([response.dict() for response in responses], 200)
        except Exception as e:
            return _({"error": str(e)}, 400)


@ns.route("/<string:scenario_id>/responses/<string:response_id>")
class ScenarioResponseDetailResource(Resource):
    @ns.doc("get_scenario_response")
    @login_required
    def get(self, scenario_id, response_id):
        """Get a specific response by ID"""
        try:
            # Use the ScenarioEngine class method directly
            response = ScenarioEngine.get_scenario_response(response_id)
            if not response:
                return _({"error": "Response not found"}, 404)
            # Convert to dict since it's an ORM model
            return _(response.__dict__, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)

    @ns.doc("update_scenario_response")
    @ns.expect(scenario_response_create_model)
    @login_required
    def put(self, scenario_id, response_id):
        """Update a scenario response"""
        try:
            data = ScenarioResponseCreate(**request.get_json())
            # Use the ScenarioEngine class method directly
            response = ScenarioEngine.update_scenario_response(response_id, data)
            if not response:
                return _({"error": "Response not found"}, 404)
            # Convert to dict since it's an ORM model
            return _(response.__dict__, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)

    @ns.doc("delete_scenario_response")
    @login_required
    def delete(self, scenario_id, response_id):
        """Delete a scenario response"""
        try:
            # Use the ScenarioEngine class method directly
            success = ScenarioEngine.delete_scenario_response(response_id)
            if not success:
                return _({"error": "Response not found"}, 404)
            return _({"message": "Response deleted successfully"}, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)


@ns.route("/<string:scenario_id>/calculate")
class ScenarioCalculateResource(Resource):
    @ns.doc("calculate_scenario")
    @login_required
    def get(self, scenario_id):
        """Calculate scenario results"""
        try:
            results = calculate_scenario_results(scenario_id=scenario_id)
            return _(results, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)


@ns.route("/<string:scenario_id>/properties/<string:property_id>/calculate")
class ScenarioPropertyCalculateResource(Resource):
    @ns.doc("calculate_scenario_property")
    @login_required
    def get(self, scenario_id, property_id):
        try:
            results = calculate_scenario_results(
                scenario_id=scenario_id, property_id=property_id
            )
            return _(results, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)


@ns.route("/compare")
class ScenarioCompareResource(Resource):
    @ns.doc("compare_scenarios")
    @ns.expect(compare_scenarios_model)
    @login_required
    def post(self):
        """Compare multiple scenarios"""
        try:
            data = request.get_json()
            scenario_ids = data.get("scenario_ids", [])
            property_ids = data.get("property_ids", None)
            term_years = data.get("term_years", 30)

            results = compare_scenarios(scenario_ids, property_ids, term_years)
            return _(results, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)


@ns.route("/comprehensive-comparison")
class ComprehensiveComparisonResource(Resource):
    @ns.doc("comprehensive_comparison")
    @ns.expect(compare_scenarios_model)
    @login_required
    def post(self):
        """Get comprehensive comparison of scenarios"""
        try:
            data = request.get_json()
            scenario_ids = data.get("scenario_ids", [])
            property_ids = data.get("property_ids", None)
            term_years = data.get("term_years", 30)

            results = get_comprehensive_comparison(scenario_ids, property_ids, term_years)
            return _(results, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)


@ns.route("/metric-comparison")
class MetricComparisonResource(Resource):
    @ns.doc("metric_comparison")
    @ns.expect(metric_comparison_model)
    @login_required
    def post(self):
        """Get specific metric comparison across scenarios"""
        try:
            data = request.get_json()
            scenario_ids = data.get("scenario_ids", [])
            metric_type = data.get("metric_type")
            property_ids = data.get("property_ids", None)
            term_years = data.get("term_years", 30)

            if not metric_type:
                return _({"error": "metric_type is required"}, 400)

            results = get_metric_comparison(
                scenario_ids, metric_type, property_ids, term_years
            )
            return _(results, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)

@ns.route("/<string:scenario_id>/calculate/properties")
class ScenarioCalculateMultiplePropertiesResource(Resource):
    @ns.doc("calculate_scenario_multiple_properties")
    @ns.expect(ns.model('CalculateMultipleProperties', {
        'property_ids': fields.List(fields.String, required=True, description='List of property IDs to apply scenario to')
    }))
    @login_required
    def post(self, scenario_id):
        try:
            data = request.get_json()
            property_ids = data.get("property_ids", [])
            
            if not property_ids:
                return _({"error": "property_ids is required and cannot be empty"}, 400)
            
            results = calculate_scenario_for_specific_properties(scenario_id, property_ids)
            return _(results, 200)
        except Exception as e:
            return _({"error": str(e)}, 400)

scenario_bp = Blueprint("scenarios", __name__, url_prefix="/api/v1")
api.add_namespace(ns)