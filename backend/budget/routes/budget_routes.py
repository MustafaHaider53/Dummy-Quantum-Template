from flask import Blueprint, request
from flask_restx import Resource
import logging
from backend.utilities.api import api, json_response as _
from user.middleware.auth_middleware import login_required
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
from ..schema.budgeting import (
    ExpenseRequest,
    IncomeRequest,
    ExpenseUpdate,
    IncomeUpdate,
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
    budget_ns,
)
from ...user.swagger_models.auth_models import error_model

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

budget_bp = Blueprint("budget", __name__, url_prefix="/api/v1")
budget_ns = api.namespace("/api/v1/budget", description="Budget Operation operations")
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

api.add_namespace(budget_ns)


@budget_ns.route("/expenses")
class ExpenseResource(Resource):
    @budget_ns.doc("add_expense")
    @login_required
    @budget_ns.expect(expense_model, validate=True)
    @budget_ns.response(201, "Expense added successfully", expense_response_model)
    @budget_ns.response(400, "Invalid input data", error_model)
    @budget_ns.response(401, "Unauthorized", error_model)
    def post(self):
        """Create a new expense"""
        data = ExpenseRequest(**request.get_json())
        result = add_expense_fun(data)
        return _(result, 201)

    @budget_ns.doc("list_expenses", params={"frequency": "frequency of the income"})
    @login_required
    @budget_ns.response(
        200, "Expenses retrieved successfully", [list_expense_response_model]
    )
    @budget_ns.response(401, "Unauthorized", error_model)
    def get(self):
        """List all expenses for a period"""
        result = list_expenses_fun(request.args.get("frequency"))
        return _(result, 200)


@budget_ns.route("/expenses/<string:expense_id>")
class ExpenseDetailResource(Resource):
    @budget_ns.doc("update_expense")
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
        "get_budget_summary", params={"frequency": "frequency of the income"}
    )
    @login_required
    @budget_ns.response(200, "Budget summary retrieved", budget_summary_model)
    @budget_ns.response(401, "Unauthorized", error_model)
    def get(self):
        result = get_surplus(request.args.get("frequency"))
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
