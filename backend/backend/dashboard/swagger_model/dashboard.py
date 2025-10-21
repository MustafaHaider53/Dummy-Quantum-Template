from flask_restx import Namespace, fields

dashboard_ns = Namespace("dashboard", description="Dashboard operations")

# Monthly Cashflow Model
monthly_cashflow_model = dashboard_ns.model(
    "MonthlyCashflow",
    {
        "total_income": fields.Float(
            required=True,
            description="Total monthly income",
            example=12000.00
        ),
        "total_expense": fields.Float(
            required=True,
            description="Total monthly expenses",
            example=7550.00
        ),
        "net_cashflow": fields.Float(
            required=True,
            description="Net cashflow (income - expenses)",
            example=4450.00
        ),
        "available_investable": fields.Float(
            required=True,
            description="Amount available for investment",
            example=3115.00
        ),
    }
)

# Portfolio Overview Model
portfolio_overview_model = dashboard_ns.model(
    "PortfolioOverview",
    {
        "total_portfolio_value": fields.Float(
            required=True,
            description="Total value of all properties",
            example=2450000.00
        ),
        "net_equity": fields.Float(
            required=True,
            description="Net equity (portfolio value - loans)",
            example=765250.00
        ),
        "property_cashflow_monthly": fields.Float(
            required=True,
            description="Monthly cashflow from properties",
            example=4500.00
        ),
        "total_monthly_cashflow": fields.Float(
            required=True,
            description="Total monthly cashflow from all sources",
            example=4450.00
        ),
    }
)

# Dashboard Summary Model
dashboard_summary_model = dashboard_ns.model(
    "DashboardSummary",
    {
        "portfolio": fields.Nested(
            portfolio_overview_model,
            required=True,
            description="Portfolio overview data"
        ),
        "cashflow": fields.Nested(
            monthly_cashflow_model,
            required=True,
            description="Cashflow data"
        ),
    }
)

# Error Model (reuse from existing or create specific one)
error_model = dashboard_ns.model(
    "Error",
    {
        "error": fields.String(
            required=True,
            description="Error message",
            example="Failed to fetch dashboard data"
        ),
        "code": fields.Integer(
            required=True,
            description="HTTP status code",
            example=500
        ),
        "details": fields.String(
            required=False,
            description="Additional error details",
            example="Database connection failed"
        ),
    }
)

# If you want separate models for each endpoint response, you can also create:
portfolio_overview_response_model = dashboard_ns.model(
    "PortfolioOverviewResponse",
    {
        "total_portfolio_value": fields.Float(required=True, example=2450000.00),
        "net_equity": fields.Float(required=True, example=765250.00),
        "property_cashflow_monthly": fields.Float(required=True, example=4500.00),
        "total_monthly_cashflow": fields.Float(required=True, example=4450.00),
    }
)

monthly_cashflow_response_model = dashboard_ns.model(
    "MonthlyCashflowResponse",
    {
        "total_income": fields.Float(required=True, example=12000.00),
        "total_expense": fields.Float(required=True, example=7550.00),
        "net_cashflow": fields.Float(required=True, example=4450.00),
        "available_investable": fields.Float(required=True, example=3115.00),
    }
)