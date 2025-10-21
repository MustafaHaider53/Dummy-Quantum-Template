from flask_restx import Namespace, fields

budget_ns = Namespace("budget", description="Budget operations")

# Enums for Select2 UI - Now as simple strings since we allow custom values
category_model = budget_ns.model(
    "Category",
    {
        "value": fields.String(
            required=True,
            description="Can be any category name (predefined or custom)",
            example="Groceries",
        )
    },
)


# Base property model (for responses)
property_model = budget_ns.model(
    "Property",
    {
        "name": fields.String(
            required=True,
            description="Property name as entered by user",
            example="Main Street Apartment",
        ),
        "address": fields.String(
            required=False,
            description="Optional property address",
            example="123 Main St",
        ),
    },
)

# Expense Models
expense_model = budget_ns.model(
    "Expense",
    {
        "name": fields.String(
            required=True, min_length=1, max_length=100, example="Groceries"
        ),
        "amount": fields.Float(required=True, gt=0, example=150.50),
        "category": fields.String(
            required=True,
            description="Any category name (predefined or custom)",
            min_length=1,
            max_length=50,
            example="Food",
        ),
        "is_recurring": fields.Boolean(
            default=False, description="Whether expense recurs"
        ),
        "is_essential": fields.Boolean(
            default=False, description="Whether expense is essential"
        ),
        "is_debt_payment": fields.Boolean(
            required=False, description="Whether expense is debt_payment"
        ),
        "frequency": fields.String(
            enum=["Monthly", "Yearly", "Weekly", "One-time"],
            default="Monthly",
            description="Recurrence frequency",
        ),
        "property_name": fields.String(
            required=False,
            description="Optional associated property name",
            max_length=100,
            example="Vacation Home",
            allow_null=True,
        ),
    },
)

expense_update_model = budget_ns.clone(
    "ExpenseUpdate",
    expense_model,
    {
        "name": fields.String(
            required=False,
            min_length=1,
            max_length=100,
            description="Name of the expense (optional for update)",
            example="Updated Grocery Budget",
        ),
        "amount": fields.Float(
            required=False,
            gt=0,
            description="Amount of the expense (optional for update)",
            example=175.75,
        ),
        "category": fields.String(
            required=False,
            min_length=1,
            max_length=50,
            description="Updated category (optional)",
            example="Food & Dining",
        ),
        "is_recurring": fields.Boolean(
            required=False, description="Whether expense recurs (optional)"
        ),
        "is_essential": fields.Boolean(
            required=False, description="Whether expense is essential (optional)"
        ),
        "is_debt_payment": fields.Boolean(
            required=False, description="Whether expense is debt_payment (optional)"
        ),
        "frequency": fields.String(
            required=False,
            enum=["Monthly", "Yearly", "Weekly", "One-time"],
            description="Updated recurrence frequency (optional)",
            example="Weekly",
        ),
        "property_name": fields.String(
            required=False,
            max_length=100,
            description="Updated associated property name (optional). "
            "Set to empty string to remove property association.",
            example="Vacation Home",
            allow_null=True,
        ),
    },
)

# Income Models
income_model = budget_ns.model(
    "Income",
    {
        "name": fields.String(
            required=True, min_length=1, max_length=100, example="Salary"
        ),
        "amount": fields.Float(required=True, gt=0, example=5000.00),
        "category": fields.String(
            required=True,
            description="Any income category name",
            min_length=1,
            max_length=50,
            example="Salary",
        ),
        "is_recurring": fields.Boolean(
            default=True, description="Most income is recurring"
        ),
        "frequency": fields.String(
            enum=["Monthly", "Yearly", "Weekly", "One-time"],
            default="Monthly",
            description="Recurrence frequency",
        ),
        "property_name": fields.String(
            required=False,
            description="Optional associated property name",
            max_length=100,
            example="Rental Property",
            allow_null=True,
        ),
    },
)

income_update_model = budget_ns.clone(
    "IncomeUpdate",
    income_model,
    {
        "name": fields.String(
            required=False,
            min_length=1,
            max_length=100,
            description="Name of the income (optional for update)",
            example="Updated Salary Amount",
        ),
        "amount": fields.Float(
            required=False,
            gt=0,
            description="Amount of the income (optional for update)",
            example=5500.00,
        ),
        "category": fields.String(
            required=False,
            min_length=1,
            max_length=50,
            description="Updated income category (optional)",
            example="Salary & Bonus",
        ),
        "is_recurring": fields.Boolean(
            required=False, description="Whether income recurs (optional)"
        ),
        "frequency": fields.String(
            required=False,
            enum=["Monthly", "Yearly", "Weekly", "One-time"],
            description="Updated recurrence frequency (optional)",
            example="Biweekly",
        ),
        "property_name": fields.String(
            required=False,
            max_length=100,
            description="Updated associated property name (optional). "
            "Set to empty string to remove property association.",
            example="Downtown Rental",
            allow_null=True,
        ),
    },
)

# Response Models
expense_response_model = budget_ns.model(
    "ExpenseResponse",
    {
        "id": fields.Integer(required=True, example=123),
        "user_id": fields.Integer(required=True, example=1),
        "name": fields.String(required=True, example="Groceries"),
        "amount": fields.Float(required=True, example=150.50),
        "category": fields.String(required=True, example="Food"),
        "is_recurring": fields.Boolean(default=False),
        "is_essential": fields.Boolean(default=False),
        "is_debt_payment": fields.Boolean(default=False),
        "frequency": fields.String(example="Monthly"),
        "property": fields.Nested(property_model, required=False),
    },
)

income_response_model = budget_ns.model(
    "IncomeResponse",
    {
        "id": fields.Integer(required=True, example=456),
        "user_id": fields.Integer(required=True, example=1),
        "name": fields.String(required=True, example="Salary"),
        "amount": fields.Float(required=True, example=5000.00),
        "category": fields.String(required=True, example="Salary"),
        "is_recurring": fields.Boolean(default=True),
        "frequency": fields.String(example="Monthly"),
        "property": fields.Nested(property_model, required=False),
    },
)

# Budget Summary Models
period_model = budget_ns.model(
    "Period",
    {
        "frequency": fields.String(
            required=False,
            default="Monthly",
            description="Budget period frequency (Monthly or Yearly)",
            example="Monthly",
        ),
    },
)
budget_summary_model = budget_ns.model(
    "BudgetSummary",
    {
        "total_income": fields.Float(required=True, example=12000.00),
        "total_expense": fields.Float(required=True, example=7550.00),
        "surplus": fields.Float(required=True, example=4450.00),
    },
)


list_income_response_model = budget_ns.model(
    "listIncomeResponse",
    {
        "incomes": fields.List(fields.Nested(income_response_model)),
        "total_incomes": fields.Integer,
    },
)

list_expense_response_model = budget_ns.model(
    "listExpenseResponse",
    {
        "expenses": fields.List(fields.Nested(expense_response_model)),
        "total_expenses": fields.Integer,
    },
)


household_model = budget_ns.model(
    "Household",
    {
        "id": fields.String(required=True, example="hh_12345"),
        "name": fields.String(required=True, example="Smith Family"),
        "primary_user_id": fields.String(required=True, example="user_123"),
        "created_at": fields.DateTime(example="2023-01-01T00:00:00Z"),
    },
)

household_member_model = budget_ns.model(
    "HouseholdMember",
    {
        "user_id": fields.String(required=True, example="user_456"),
        "email": fields.String(required=True, example="member@example.com"),
        "name": fields.String(example="Jane Smith"),
        "joined_at": fields.DateTime(example="2023-01-02T00:00:00Z"),
    },
)

household_finances_model = budget_ns.model(
    "HouseholdFinances",
    {
        "view_mode": fields.String(
            required=True,
            enum=["individual", "family"],
            example="family",
            description="Current view mode",
        ),
        "members": fields.List(
            fields.Nested(
                budget_ns.model(
                    "MemberFinance",
                    {
                        "user_id": fields.String(example="user_123"),
                        "name": fields.String(example="John Smith"),
                        "total_income": fields.Float(example=5000.00),
                        "total_expense": fields.Float(example=3000.00),
                        "surplus": fields.Float(example=2000.00),
                    },
                )
            )
        ),
        "combined": fields.Nested(
            budget_ns.model(
                "CombinedFinance",
                {
                    "total_income": fields.Float(example=12000.00),
                    "total_expense": fields.Float(example=8000.00),
                    "surplus": fields.Float(example=4000.00),
                    "member_count": fields.Integer(example=3),
                },
            )
        ),
    },
)

budget_summary_model = budget_ns.inherit(
    "BudgetSummary",
    budget_summary_model,
    {
        "view_mode": fields.String(
            required=False,
            enum=["individual", "family"],
            default="individual",
            description="View mode for the budget summary",
        ),
        "is_household": fields.Boolean(
            required=False,
            default=False,
            description="Whether this summary represents a household",
        ),
    },
)

# Add household-specific request models
household_create_model = budget_ns.model(
    "HouseholdCreate",
    {
        "name": fields.String(
            required=True,
            min_length=2,
            max_length=100,
            example="Smith Family Household",
        )
    },
)

household_add_member_model = budget_ns.model(
    "HouseholdAddMember",
    {
        "email": fields.String(
            required=True,
            description="Email of user to add",
            example="partner@example.com",
        ),
        "relationship": fields.String(
            required=False,
            enum=["partner", "child", "parent", "other"],
            default="partner",
            description="Relationship to primary user",
        ),
    },
)
