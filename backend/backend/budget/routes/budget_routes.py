from flask import Blueprint, request
from flask_restx import Resource, fields
import logging
from backend.utilities.api import api, json_response as _
from ...user.middleware.auth_middleware import login_required
from ..controllers.budgeting import (
    add_expense_fun,
    add_income_fun,
    update_expense_fun,
    update_income_fun,
    list_expenses_fun,
    list_income_fun,
    delete_expense_fun,
    delete_income_fun,
    integrate_bank_details,
    get_surplus,
)
from ..controllers.household import (
    list_household_members,
    create_household,
    add_household_member,
    get_household_details,
    remove_household_member,
)
from ..schema.budgeting import (
    ExpenseRequest,
    IncomeRequest,
    ExpenseUpdate,
    IncomeUpdate,
    HouseholdCreateRequest,
    HouseholdMemberRequest,
)
from ..swagger_model.budget_model import (
    expense_model,
    income_model,
    expense_update_model,
    income_update_model,
    expense_response_model,
    income_response_model,
    budget_summary_model,
    period_model,
    property_model,
    list_income_response_model,
    list_expense_response_model,
    household_add_member_model,
    household_create_model,
    household_model,
    household_member_model,
    budget_ns,
)
from ...user.swagger_models.auth_models import error_model
from backend.utilities.permissions import permission_required
from backend.extensions import db

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

budget_bp = Blueprint("budget", __name__, url_prefix="/api/v1")
budget_ns = api.namespace("/api/v1/budget", description="Budget Operation operations")  # noqa: F811
# Register all models
api.models[expense_model.name] = expense_model
api.models[income_model.name] = income_model
api.models[expense_update_model.name] = expense_update_model
api.models[income_update_model.name] = income_update_model
api.models[expense_response_model.name] = expense_response_model
api.models[income_response_model.name] = income_response_model
api.models[budget_summary_model.name] = budget_summary_model
api.models[period_model.name] = period_model
api.models[error_model.name] = error_model
api.models[property_model.name] = property_model
api.models[list_income_response_model.name] = list_income_response_model
api.models[list_expense_response_model.name] = list_expense_response_model
api.models[household_model.name] = household_model
api.models[household_member_model.name] = household_member_model
api.models[household_create_model.name] = household_create_model
api.models[household_add_member_model.name] = household_add_member_model

api.add_namespace(budget_ns)


@budget_ns.route("/expenses")
class ExpenseResource(Resource):
    @budget_ns.doc("add_expense")
    @login_required
    @permission_required("create_expense", db.session)
    @budget_ns.expect(expense_model, validate=True)
    @budget_ns.response(201, "Expense added successfully", expense_response_model)
    @budget_ns.response(400, "Invalid input data", error_model)
    @budget_ns.response(401, "Unauthorized", error_model)
    def post(self):
        """Create a new expense"""
        data = ExpenseRequest(**request.get_json())
        result = add_expense_fun(data)
        return _(result.model_dump(), 201)

    @budget_ns.doc(
        "list_expenses",
        params={
            "frequency": "frequency of the income",
            "is_essential": "Is essential or not",
        },
    )
    @login_required
    @permission_required("view_expense", db.session)
    @budget_ns.response(
        200, "Expenses retrieved successfully", [list_expense_response_model]
    )
    @budget_ns.response(401, "Unauthorized", error_model)
    def get(self):
        """List all expenses for a period"""
        result = list_expenses_fun(
            request.args.get("frequency"),
            request.args.get("is_essential", "").lower() == "true",
        )
        return _(result, 200)


@budget_ns.route("/expenses/<string:expense_id>")
class ExpenseDetailResource(Resource):
    @budget_ns.doc("update_expense")
    @permission_required("update_expense", db.session)
    @login_required
    @budget_ns.expect(expense_update_model, validate=True)
    @budget_ns.response(200, "Expense updated successfully", expense_response_model)
    @budget_ns.response(400, "Invalid input data", error_model)
    @budget_ns.response(401, "Unauthorized", error_model)
    @budget_ns.response(404, "Expense not found", error_model)
    def patch(self, expense_id):
        """Update an existing expense"""
        data = ExpenseUpdate(**request.get_json())
        result = update_expense_fun(expense_id, data)
        return _(result, 200)

    @budget_ns.doc("delete_expense")
    @login_required
    @permission_required("delete_expense", db.session)
    @budget_ns.response(200, "Expense deleted successfully")
    @budget_ns.response(401, "Unauthorized", error_model)
    @budget_ns.response(404, "Expense not found", error_model)
    def delete(self, expense_id):
        result = delete_expense_fun(expense_id)
        return _(result, 200)


@budget_ns.route("/incomes")
class IncomeResource(Resource):
    @budget_ns.doc("add_income")
    @login_required
    @budget_ns.expect(income_model, validate=True)
    @budget_ns.response(201, "Income added successfully", income_response_model)
    @budget_ns.response(400, "Invalid input data", error_model)
    @budget_ns.response(401, "Unauthorized", error_model)
    def post(self):
        """Create a new income"""
        data = IncomeRequest(**request.get_json())
        result = add_income_fun(data)
        return _(result, 201)

    @budget_ns.doc("list_incomes", params={"frequency": "frequency of the income"})
    @login_required
    @budget_ns.response(
        200, "Incomes retrieved successfully", [list_income_response_model]
    )
    @budget_ns.response(401, "Unauthorized", error_model)
    def get(self):
        """List all incomes for a period"""
        result = list_income_fun(request.args.get("frequency"))
        return _(result, 200)


@budget_ns.route("/incomes/<string:income_id>")
class IncomeDetailResource(Resource):
    @budget_ns.doc("update_income")
    @login_required
    @budget_ns.expect(income_update_model, validate=True)
    @budget_ns.response(200, "Income updated successfully", income_response_model)
    @budget_ns.response(400, "Invalid input data", error_model)
    @budget_ns.response(401, "Unauthorized", error_model)
    @budget_ns.response(404, "Income not found", error_model)
    def patch(self, income_id):
        """Update an existing income"""
        data = IncomeUpdate(**request.get_json())
        result = update_income_fun(income_id, data)
        return _(result, 200)

    @budget_ns.doc("delete_income")
    @login_required
    @budget_ns.response(200, "Income deleted successfully")
    @budget_ns.response(401, "Unauthorized", error_model)
    @budget_ns.response(404, "Income not found", error_model)
    def delete(self, income_id):
        result = delete_income_fun(income_id)
        return _(result, 200)


@budget_ns.route("/summary")
class BudgetSummaryResource(Resource):
    @budget_ns.doc(
        "get_budget_summary",
        params={
            "frequency": "frequency of the income",
            "view_mode": "View mode (individual/family)",
        },
    )
    @login_required
    @budget_ns.response(200, "Budget summary retrieved", budget_summary_model)
    @budget_ns.response(401, "Unauthorized", error_model)
    def get(self):
        result = get_surplus(
            request.args.get("frequency"), request.args.get("view_mode")
        )
        return _(result, 200)


@budget_ns.route("/integrate_bank")
class BankIntegrationResource(Resource):
    @budget_ns.doc("integrate_bank")
    @login_required
    @budget_ns.response(200, "Bank details integrated successfully")
    @budget_ns.response(401, "Unauthorized", error_model)
    def post(self):
        result = integrate_bank_details()
        return _(result, 200)


@budget_ns.route("/household")
class HouseholdResource(Resource):
    @budget_ns.doc("create_household")
    @login_required
    @budget_ns.expect(household_create_model)
    @budget_ns.response(201, "Created", household_model)
    @budget_ns.response(400, "Validation error", error_model)
    def post(self):
        """Create a new household group"""
        data = HouseholdCreateRequest(**request.get_json())
        result = create_household(data)
        return _(result, 201)

    @budget_ns.doc("get_household")
    @login_required
    @budget_ns.response(200, "Success", household_model)
    @budget_ns.response(404, "No household found")
    def get(self):
        """Get current user's household details"""
        result = get_household_details()
        return _(result, 200)


@budget_ns.route("/household/members")
class HouseholdMemberResource(Resource):
    @budget_ns.doc("list_household_members")
    @login_required
    @budget_ns.response(
        200, "Success", fields.List(fields.Nested(household_member_model))
    )
    def get(self):
        """List all household members"""
        result = list_household_members()
        return _(result, 200)

    @budget_ns.doc("add_household_member")
    @login_required
    @budget_ns.expect(household_add_member_model)
    @budget_ns.response(200, "Member added", household_member_model)
    @budget_ns.response(400, "Invalid member", error_model)
    def post(self):
        """Add member to household"""
        data = HouseholdMemberRequest(**request.get_json())
        result = add_household_member(data)
        return _(result, 200)


@budget_ns.route("/household/members/<string:member_id>")
class HouseholdMemberDetailResource(Resource):
    @budget_ns.doc("remove_household_member")
    @login_required
    @budget_ns.response(204, "Member removed")
    @budget_ns.response(403, "Not authorized", error_model)
    def delete(self, member_id):
        """Remove member from household"""
        remove_household_member(member_id)
        return _("", 204)
