# from flask_restx import Namespace, fields

# scenario_ns = Namespace("scenario", description="Scenario operations")

# # Property model
# property_model = scenario_ns.model(
#     "ScenarioProperty",
#     {
#         "id": fields.Integer(readOnly=True, description="Property ID"),
#         "address": fields.String(
#             required=True,
#             description="Full property address",
#             example="123 Investment St, Sydney NSW 2000"
#         ),
#         "purchase_price": fields.Float(
#             required=True,
#             description="Purchase price in dollars",
#             example=850000.00
#         ),
#         "deposit_amount": fields.Float(
#             required=True,
#             description="Deposit amount in dollars",
#             example=50000.00
#         ),
#         "interest_rate": fields.Float(
#             required=True,
#             description="Annual interest rate (0-1)",
#             example=0.05
#         ),
#         "rental_income": fields.Float(
#             required=True,
#             description="Weekly rental income",
#             example=560.00
#         ),
#         "growth_rate": fields.Float(
#             required=True,
#             description="Expected annual growth rate (0-1)",
#             example=0.04
#         ),
#         "term_years": fields.Integer(
#             required=True,
#             description="Loan term in years",
#             example=30
#         ),
#         "vacancy_rate": fields.Float(
#             required=False,
#             description="Expected vacancy rate (0-1)",
#             example=0.0386
#         ),
#         "stamp_duty": fields.Float(
#             required=False,
#             description="Stamp duty amount",
#             example=35000.00
#         ),
#         "renovation_budget": fields.Float(
#             required=False,
#             description="Renovation budget",
#             example=2400.00,
#             default=0.0
#         ),
#         "renovation_uplift": fields.Float(
#             required=False,
#             description="Expected value uplift from renovation",
#             example=1200.00,
#             default=0.0
#         ),
#         # Calculated fields
#         "loan_amount": fields.Float(
#             readOnly=True,
#             description="Calculated loan amount",
#             example=800000.00
#         ),
#         "lvr": fields.Float(
#             readOnly=True,
#             description="Loan-to-value ratio",
#             example=0.80
#         ),
#         "monthly_repayment": fields.Float(
#             readOnly=True,
#             description="Estimated monthly repayment",
#             example=3654.00
#         ),
#         "monthly_cashflow": fields.Float(
#             readOnly=True,
#             description="Estimated monthly cashflow",
#             example=-837.00
#         ),
#         "future_value": fields.Float(
#             readOnly=True,
#             description="Projected future value",
#             example=1065650.00
#         )
#     }
# )

# # Scenario models
# scenario_base_model = scenario_ns.model(
#     "ScenarioBase",
#     {
#         "name": fields.String(
#             required=True,
#             description="Scenario name",
#             example="5-Year Investment Plan"
#         ),
#         "description": fields.String(
#             required=False,
#             description="Scenario description",
#             example="Focus on high-growth suburbs"
#         ),
#     }
# )


# scenario_response_model = scenario_ns.inherit(
#     "ScenarioResponse",
#     scenario_base_model,
#     {
#         "id": fields.Integer(
#             readOnly=True,
#             description="Scenario ID"
#         ),
#         "created_at": fields.DateTime(
#             readOnly=True,
#             description="Creation timestamp"
#         ),
#         "updated_at": fields.DateTime(
#             readOnly=True,
#             description="Last update timestamp"
#         ),
#         "user_id": fields.Integer(
#             readOnly=True,
#             description="Owner user ID"
#         )
#     }
# )

# scenario_list_model = scenario_ns.model(
#     "ScenarioList",
#     {
#         "scenarios": fields.List(
#             fields.Nested(scenario_response_model),
#             description="List of scenarios"
#         ),
#         "total": fields.Integer(
#             description="Total count of scenarios"
#         )
#     }
# )

# # For AI analysis responses
# risk_warning_model = scenario_ns.model(
#     "RiskWarning",
#     {
#         "type": fields.String(
#             description="Warning type",
#             example="LVR"
#         ),
#         "message": fields.String(
#             description="Warning message",
#             example="High LVR detected (85%)"
#         ),
#         "severity": fields.String(
#             description="Warning severity level",
#             example="high",
#             enum=["low", "medium", "high"]
#         )
#     }
# )

# ai_analysis_model = scenario_ns.model(
#     "AIAnalysis",
#     {
#         "scenario_id": fields.Integer(
#             description="Scenario ID analyzed"
#         ),
#         "warnings": fields.List(
#             fields.Nested(risk_warning_model),
#             description="List of risk warnings"
#         ),
#         "suggestions": fields.List(
#             fields.String,
#             description="List of improvement suggestions",
#             example=["Consider increasing deposit amount"]
#         ),
#         "summary": fields.String(
#             description="AI-generated summary",
#             example="This scenario shows potential but has some risks..."
#         )
#     }
# )
