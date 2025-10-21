from ..models.scenario import Scenario, ScenarioAssumption

from ..schema.scenario import (
    ScenarioCreate,
    ScenarioResponse,
)

from backend.extensions import db
from backend.budget.controllers.budgeting import Budgeting


class ScenarioEngine:
    @staticmethod
    def create_scenario(data: ScenarioCreate):
        user_id = Budgeting.get_user_id_for_query()
        scenario = Scenario(
            user_id=user_id,
            name=data.name,
        )
        db.session.add(scenario)
        db.session.flush()

        if data.assumption:
            # Extract assumption data and create with dictionary unpacking
            assumption_data = (
                data.assumption.dict()
                if hasattr(data.assumption, "dict")
                else dict(data.assumption)
            )
            assumption_data["scenario_id"] = scenario.id

            assumption = ScenarioAssumption(**assumption_data)
            db.session.add(assumption)
        db.session.commit()
        return ScenarioResponse.from_orm(scenario)


def create_scenario(data: ScenarioCreate):
    return ScenarioEngine.create_scenario(data=data)


# # controllers/scenario.py
# from flask import g
# from ..models.scenario import Scenario, ScenarioProperty
# from ..schema.scenario import (
#     ScenarioCreate,
#     ScenarioUpdate,
#     ScenarioResponse,
#     PropertyResponse,
#     MultiScenarioResponse,
#     ScenarioPropertyCreate,
# )
# from backend.extensions import db
# from backend.utilities.exceptions import CustomException
# from backend.user.models.group import Groups


# class ScenarioEngine:
#     @staticmethod
#     def get_user_id_for_query():
#         """Reuse your existing user ID helper"""
#         if (
#             hasattr(g, "tenant")
#             and g.group.group != Groups.ADMIN
#             and g.group.group != Groups.PARTNER
#         ):
#             return g.tenant.user_id
#         return g.user.id


#     @staticmethod
#     def calculate_property_metrics(property_data: dict):
#         purchase_price = property_data['purchase_price']
#         deposit = property_data['deposit_amount']
#         rate = property_data['interest_rate']
#         rent = property_data['rental_income']
#         growth = property_data['growth_rate']
#         years = property_data['term_years']
#         reno_cost = property_data.get('renovation_budget', 0)
#         reno_uplift = property_data.get('renovation_uplift', 0)
#         vacancy = property_data.get('vacancy_rate', 0)

#         # Calculations
#         loan = purchase_price - deposit
#         lvr = loan / purchase_price
#         monthly_interest = (loan * rate) / 12
#         annual_rent = rent * 52 * (1 - vacancy)
#         monthly_rent = annual_rent / 12
#         monthly_cashflow = monthly_rent - monthly_interest - 250  # Estimated costs
#         future_value = purchase_price * ((1 + growth) ** years)

#         return {
#             "loan_amount": loan,
#             "lvr": lvr,
#             "monthly_repayment": monthly_interest,
#             "monthly_cashflow": monthly_cashflow,
#             "future_value": future_value
#         }

#     @staticmethod
#     def get_financial_summary(scenario_id):
#         user_id = ScenarioEngine.get_user_id_for_query()
#         scenario = Scenario.query.filter_by(id=scenario_id, user_id=user_id).first()
#         if not scenario:
#             raise CustomException("scenario not found", 404)

#         return True

#     @staticmethod
#     def create_scenario(data: ScenarioCreate):
#         user_id = ScenarioEngine.get_user_id_for_query()
#         scenario = Scenario(
#             user_id=user_id,
#             name=data.name,
#             description=data.description
#         )

#         db.session.add(scenario)
#         db.session.commit()
#         return ScenarioResponse.model_validate(scenario).model_dump()


#     @staticmethod
#     def add_scenario_property(data: ScenarioPropertyCreate):
#         property = ScenarioProperty(
#             scenario_id=data.scenario_id,
#             name= data.name,
#             address=data.address,
#             purchase_price=data.purchase_price,
#             deposit_amount=data.deposit_amount,
#             interest_rate=data.interest_rate,
#             rental_income=data.rental_income,
#             growth_rate=data.growth_rate,
#             term_years=data.term_years,
#             vacancy_rate=data.vacancy_rate,
#             stamp_duty=data.stamp_duty,
#             renovation_budget=data.renovation_budget,
#             renovation_uplift=data.renovation_uplift,
#             council_rate=

#         )
#         db.session.add(property)
#         db.session.commit()

#         return PropertyResponse.model_validate(property).model_dump()


#     @staticmethod
#     def update_scenario(scenario_id: int, data: ScenarioUpdate):
#         try:
#             user_id = ScenarioEngine.get_user_id_for_query()
#             scenario = Scenario.query.filter_by(id=scenario_id, user_id=user_id).first()

#             if not scenario:
#                 raise CustomException("Scenario not found or access denied", 404)

#             # Update scenario fields if provided
#             update_data = data.model_dump(exclude_unset=True, exclude={'properties'})
#             for field, value in update_data.items():
#                 setattr(scenario, field, value)

#             # Update properties if provided
#             if 'properties' in data.model_dump(exclude_unset=True):
#                 # Delete existing properties
#                 ScenarioProperty.query.filter_by(scenario_id=scenario.id).delete()

#                 # Add updated properties
#                 for prop_data in data.properties:
#                     metrics = ScenarioEngine.calculate_property_metrics(prop_data.model_dump())

#                     property = ScenarioProperty(
#                         scenario_id=scenario.id,
#                         address=prop_data.address,
#                         purchase_price=prop_data.purchase_price,
#                         deposit_amount=prop_data.deposit_amount,
#                         interest_rate=prop_data.interest_rate,
#                         rental_income=prop_data.rental_income,
#                         growth_rate=prop_data.growth_rate,
#                         term_years=prop_data.term_years,
#                         vacancy_rate=prop_data.vacancy_rate,
#                         stamp_duty=prop_data.stamp_duty,
#                         renovation_budget=prop_data.renovation_budget,
#                         renovation_uplift=prop_data.renovation_uplift,
#                         **metrics
#                     )

#                     db.session.add(property)

#             db.session.commit()
#             return ScenarioResponse.model_validate(scenario).model_dump()

#         except Exception as e:
#             db.session.rollback()
#             raise CustomException(f"Failed to update scenario: {str(e)}", 500)


# def create_scenario(data: ScenarioCreate):
#     return ScenarioEngine.create_scenario(data=data)

# def add_scenario_property(data: ScenarioPropertyCreate):
#     return ScenarioEngine.add_scenario_property(data)

# def get_financial_summary(scenario_id):
#     return ScenarioEngine.get_financial_summary(scenario_id)

# def update_scenario(scenario_id, data: ScenarioUpdate):
#     return ScenarioEngine.update_scenario(scenario_id, data)

# # def get_scenario()
