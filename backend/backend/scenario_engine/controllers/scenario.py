from typing import List, Optional, Dict, Any
from sqlalchemy.orm import joinedload
from backend.extensions import db
from ..models.scenario import (
    Scenario,
    ScenarioAssumption,
    ScenarioResponses,
    scenario_properties,
)
from ..schema.scenario import (
    ScenarioCreate,
    ScenarioUpdate,
    ScenarioResponse,
    ScenarioResponseCreate,
    ScenarioEngineResponse,
)
from backend.portfolio.filter.property import (
    get_properties,
    FilterParams,
)
from backend.budget.controllers.budgeting import Budgeting


class ScenarioCalculator:
    @staticmethod
    def calculate_scenario(
        scenario: Scenario, property_data: Dict[str, Any], term_years: int = 30
    ) -> Dict[str, Any]:
        assumption = scenario.assumption

        # Extract property data
        property_value = property_data.get("property_value", 0)
        deposit_amount = property_data.get("deposit_amount", 0)
        rental_income = property_data.get("rental_income", 0)

        # Convert percentages to decimals
        growth_rate = assumption.growth_rate / 100
        interest_rate = assumption.interest_rate / 100
        rental_increase_pa = assumption.rental_increase_pa / 100
        acquisition_costs = assumption.acquisition_costs / 100
        ba_expenses = assumption.ba_expenses / 100
        if hasattr(assumption, "inflation"):
            inflation_rate = (
                assumption.inflation / 100 
            )

        # Calculate initial values
        total_cost = property_value * (1 + acquisition_costs)
        initial_loan = total_cost - deposit_amount
        lvr = initial_loan / total_cost if total_cost > 0 else 0

        # Calculate values for each year with proper compounding
        annual_results = []
        current_property_value = total_cost
        current_loan = initial_loan
        current_rent = rental_income * 52  # Convert weekly to annual rent

        # Track cumulative values for more realistic projections
        total_interest_paid = 0
        cumulative_cashflow = 0

        for year in range(1, term_years + 1):
            # Property value growth (compounding)
            current_property_value *= 1 + growth_rate

            # Rent growth (compounding with inflation adjustment)
            current_rent *= 1 + rental_increase_pa

            # Expenses grow with inflation
            annual_expenses = (
                current_rent * ba_expenses * (1 + inflation_rate) ** (year - 1)
            )

            # Loan amortization (principal + interest)
            if current_loan > 0:
                monthly_rate = interest_rate / 12
                total_payments = (term_years - year + 1) * 12  # Remaining payments

                if monthly_rate > 0:
                    monthly_payment = (
                        current_loan
                        * (monthly_rate * (1 + monthly_rate) ** total_payments)
                        / ((1 + monthly_rate) ** total_payments - 1)
                    )
                    annual_payment = monthly_payment * 12

                    # Calculate interest portion
                    annual_interest = current_loan * interest_rate
                    principal_payment = annual_payment - annual_interest

                    # Update loan balance
                    current_loan = max(0, current_loan - principal_payment)
                else:
                    annual_interest = 0
                    principal_payment = (
                        current_loan / (term_years - year + 1)
                        if (term_years - year + 1) > 0
                        else 0
                    )
                    current_loan = max(0, current_loan - principal_payment)
            else:
                annual_interest = 0
                principal_payment = 0

            total_interest_paid += annual_interest

            # Net cashflow
            net_cashflow = (
                current_rent - annual_expenses - annual_interest - principal_payment
            )
            cumulative_cashflow += net_cashflow

            # Equity (current value minus remaining loan)
            equity = current_property_value - current_loan

            # Passive income (cash flow after expenses and debt service)
            passive_income = (
                current_rent - annual_expenses - annual_interest - principal_payment
            )

            annual_results.append(
                {
                    "year": year,
                    "property_value": current_property_value,
                    "rent": current_rent,
                    "expenses": annual_expenses,
                    "interest": annual_interest,
                    "principal_payment": principal_payment,
                    "net_cashflow": net_cashflow,
                    "cumulative_cashflow": cumulative_cashflow,
                    "remaining_loan": current_loan,
                    "equity": equity,
                    "passive_income": passive_income,
                    "lvr": current_loan / current_property_value
                    if current_property_value > 0
                    else 0,
                }
            )

        # Calculate realistic borrowing capacity based on equity and income
        # Use bank's standard formulas: 80% of equity + 5-6x annual income
        final_equity = annual_results[-1]["equity"] if annual_results else 0
        final_annual_income = (
            annual_results[-1]["passive_income"] if annual_results else 0
        )

        # Conservative lender approach
        equity_borrowing_power = final_equity * 0.8  # 80% of equity (conservative LVR)
        income_borrowing_power = final_annual_income * 5  # 5x income multiplier

        # Total borrowing capacity (take the higher of the two)
        borrowing_capacity = max(equity_borrowing_power, income_borrowing_power)

        return {
            "initial_total_cost": total_cost,
            "initial_loan": initial_loan,
            "initial_lvr": lvr,
            "annual_results": annual_results,
            "borrowing_capacity": borrowing_capacity,
            "final_equity": final_equity,
            "final_property_value": annual_results[-1]["property_value"]
            if annual_results
            else 0,
            "final_passive_income": final_annual_income,
            "total_interest_paid": total_interest_paid,
            "cumulative_cashflow": cumulative_cashflow,
        }


class ScenarioGraphGenerator:
    @staticmethod
    def generate_graph_data(
        scenario_results: Dict[str, Any], term_years: int = 30
    ) -> Dict[str, Any]:
        """Generate graph data for the scenario results with proper future projections"""
        # Generate years at 5-year intervals
        years = list(range(2025, 2025 + term_years + 1, 5))

        # Extract data at 5-year intervals
        equity_data = []
        passive_income_data = []
        borrowing_capacity_data = []
        monthly_savings_data = []
        property_value_data = []

        annual_results = scenario_results.get("annual_results", [])

        for i, year in enumerate(years):
            year_index = min(i * 5, len(annual_results) - 1) if annual_results else 0

            if year_index < len(annual_results):
                year_data = annual_results[year_index]

                # Equity position
                equity_data.append(year_data["equity"])

                # Passive income (annual)
                passive_income_data.append(year_data["passive_income"])

                # Property value growth
                property_value_data.append(year_data["property_value"])

                # Calculate borrowing capacity at this point in time
                current_equity = year_data["equity"]
                current_income = year_data["passive_income"]

                # Use the same formula as final calculation but for current values
                current_equity_power = current_equity * 0.8
                current_income_power = current_income * 5
                current_borrowing_capacity = max(
                    current_equity_power, current_income_power
                )

                borrowing_capacity_data.append(current_borrowing_capacity)

                # Monthly savings (assume 30% of passive income after tax)
                monthly_savings = (
                    year_data["passive_income"] * 0.7 * 0.3 / 12
                )
                monthly_savings_data.append(monthly_savings)
            else:
                # Default values if no data available
                equity_data.append(0)
                passive_income_data.append(0)
                borrowing_capacity_data.append(0)
                monthly_savings_data.append(0)
                property_value_data.append(0)
        if equity_data:
            equity_data = max(equity_data) * 1.1
        return {
            "equity_position": {
                "years": years,
                "values": equity_data,
                "title": "Equity Position",
                "y_axis_label": "Equity ($)",
                "max_value": equity_data
            },
            "passive_income": {
                "years": years,
                "values": passive_income_data,
                "title": "Passive Income",
                "y_axis_label": "Annual Income ($)",
                "max_value": max(passive_income_data) * 1.1
            },
            "borrowing_capacity": {
                "years": years,
                "values": borrowing_capacity_data,
                "title": "Borrowing Capacity",
                "y_axis_label": "Capacity ($)",
                "max_value": max(borrowing_capacity_data) * 1.1
            },
            "monthly_savings": {
                "years": years,
                "values": monthly_savings_data,
                "title": "Monthly Savings",
                "y_axis_label": "Savings ($)",
                "max_value": max(monthly_savings_data) * 1.1
            },
            "property_value": {
                "years": years,
                "values": property_value_data,
                "title": "Property Value Growth",
                "y_axis_label": "Value ($)",
                "max_value": max(property_value_data) * 1.1
            },
        }

    @staticmethod
    def generate_scope_data(scenario_results: Dict[str, Any]) -> Dict[str, Any]:
        """Generate scope data for the UI components"""
        annual_results = scenario_results.get("annual_results", [])

        if not annual_results:
            return {
                "initial_loan_value": {"value": 0},
                "equity_position": {"value": 0},
                "passive_income": {"value": 0},
                "borrowing_capacity": {"value": 0},
                "saving": {"value": 0},
            }

        final_result = annual_results[-1]

        return {
            "initial_loan_value": {
                "value": scenario_results.get("initial_total_cost", 0)
            },
            "equity_position": {
                "value": final_result.get("equity", 0)
            },  # Equity position
            "passive_income": {"value": final_result.get("passive_income", 0)},
            "borrowing_capacity": {
                "value": scenario_results.get("borrowing_capacity", 0)
            },
            "Saving": {"value": final_result.get("passive_income", 0) * 0.3 / 12},
        }

    @staticmethod
    def generate_comprehensive_comparison_data(
        scenario_comparisons: List[Dict[str, Any]], term_years: int = 30
    ) -> Dict[str, Any]:
        years = list(range(2025, 2025 + term_years + 1, 5))

        metrics = {
            "portfolio_value": {
                "title": "Portfolio Value Comparison",
                "y_axis_label": "Value ($)",
                "datasets": [],
            },
            "passive_income": {
                "title": "Passive Income Comparison",
                "y_axis_label": "Annual Income ($)",
                "datasets": [],
            },
            "cumulative_cashflow": {
                "title": "Cumulative Cashflow Comparison",
                "y_axis_label": "Cashflow ($)",
                "datasets": [],
            },
            "total_debt": {
                "title": "Total Debt Comparison",
                "y_axis_label": "Debt ($)",
                "datasets": [],
            },
        }

        for comparison in scenario_comparisons:
            annual_results = comparison.get("results", {}).get("annual_results", [])
            scenario_name = comparison.get("scenario_name", "Unknown Scenario")
            scenario_id = comparison.get("scenario_id")

            portfolio_values = []
            passive_incomes = []
            cumulative_cashflows = []
            total_debts = []

            for i, year in enumerate(years):
                year_index = (
                    min(i * 5, len(annual_results) - 1) if annual_results else 0
                )

                if year_index < len(annual_results):
                    year_data = annual_results[year_index]
                    portfolio_values.append(year_data.get("property_value", 0))
                    passive_incomes.append(year_data.get("passive_income", 0))
                    cumulative_cashflows.append(year_data.get("cumulative_cashflow", 0))
                    total_debts.append(year_data.get("remaining_loan", 0))
                else:
                    portfolio_values.append(0)
                    passive_incomes.append(0)
                    cumulative_cashflows.append(0)
                    total_debts.append(0)

            metrics["portfolio_value"]["datasets"].append(
                {
                    "label": scenario_name,
                    "data": portfolio_values,
                    "scenario_id": scenario_id,
                }
            )

            metrics["passive_income"]["datasets"].append(
                {
                    "label": scenario_name,
                    "data": passive_incomes,
                    "scenario_id": scenario_id,
                }
            )

            metrics["cumulative_cashflow"]["datasets"].append(
                {
                    "label": scenario_name,
                    "data": cumulative_cashflows,
                    "scenario_id": scenario_id,
                }
            )

            metrics["total_debt"]["datasets"].append(
                {
                    "label": scenario_name,
                    "data": total_debts,
                    "scenario_id": scenario_id,
                }
            )

        # Calculate max values for each metric
        for metric_name, metric_data in metrics.items():
            all_values = []
            for dataset in metric_data["datasets"]:
                all_values.extend(dataset["data"])

            metric_data["max_value"] = (
                max(all_values) * 1.1 if all_values and max(all_values) > 0 else 1
            )
            metric_data["years"] = years

        return metrics

    @staticmethod
    def generate_comparison_graph_data(
        scenario_comparisons: List[Dict[str, Any]], metric: str, term_years: int = 30
    ) -> Dict[str, Any]:
        """Generate comparison graph data for a specific metric across scenarios"""
        years = list(range(2025, 2025 + term_years + 1, 5))
        datasets = []

        for comparison in scenario_comparisons:
            annual_results = comparison.get("results", {}).get("annual_results", [])
            values = []

            for i, year in enumerate(years):
                year_index = (
                    min(i * 5, len(annual_results) - 1) if annual_results else 0
                )

                if year_index < len(annual_results):
                    year_data = annual_results[year_index]

                    if metric == "portfolio_value":
                        values.append(year_data.get("property_value", 0))
                    elif metric == "passive_income":
                        values.append(year_data.get("passive_income", 0))
                    elif metric == "cumulative_cashflow":
                        values.append(year_data.get("cumulative_cashflow", 0))
                    elif metric == "total_debt":
                        values.append(year_data.get("remaining_loan", 0))
                    else:
                        values.append(0)
                else:
                    values.append(0)

            datasets.append(
                {
                    "label": comparison.get("scenario_name", "Unknown Scenario"),
                    "data": values,
                    "scenario_id": comparison.get("scenario_id"),
                }
            )

        # Determine appropriate labels and titles
        metric_config = {
            "portfolio_value": {
                "title": "Portfolio Value Comparison",
                "y_axis_label": "Value ($)",
            },
            "passive_income": {
                "title": "Passive Income Comparison",
                "y_axis_label": "Annual Income ($)",
            },
            "cumulative_cashflow": {
                "title": "Cumulative Cashflow Comparison",
                "y_axis_label": "Cashflow ($)",
            },
            "total_debt": {
                "title": "Total Debt Comparison",
                "y_axis_label": "Debt ($)",
            },
        }

        config = metric_config.get(
            metric, {"title": "Comparison", "y_axis_label": "Value"}
        )

        return {
            "years": years,
            "datasets": datasets,
            "title": config["title"],
            "y_axis_label": config["y_axis_label"],
            "max_value": max(
                [max(dataset["data"]) for dataset in datasets if dataset["data"]]
            )
            * 1.1
            if datasets
            else 0,
        }


class ScenarioEngine:
    @staticmethod
    def get_scenario(scenario_id: str) -> Optional[Scenario]:
        """Get a single scenario by ID with all relationships"""
        return (
            Scenario.query.options(
                joinedload(Scenario.assumption),
                joinedload(Scenario.responses),
                joinedload(Scenario.properties),
            )
            .filter(Scenario.id == scenario_id)
            .first()
        )

    @staticmethod
    def get_user_scenarios(user_id: str) -> List[Scenario]:
        """Get all scenarios for a user"""
        return (
            Scenario.query.options(
                joinedload(Scenario.assumption),
                joinedload(Scenario.responses),
                joinedload(Scenario.properties),
            )
            .filter(Scenario.user_id == user_id)
            .all()
        )

    @staticmethod
    def create_scenario(data: ScenarioCreate) -> Scenario:
        """Create a new scenario with optional assumption and properties"""
        user_id = Budgeting.get_target_user_id()

        # Create scenario
        scenario = Scenario(user_id=user_id, name=data.name)
        db.session.add(scenario)
        db.session.flush()

        if data.assumption:
            assumption_data = data.assumption.dict()
            assumption_data["scenario_id"] = scenario.id
            assumption = ScenarioAssumption(**assumption_data)
            db.session.add(assumption)

        properties_query = get_properties(FilterParams(owner_id=user_id))
        properties = db.session.execute(properties_query).first()
        if properties:
            for property in properties:
                stmt = scenario_properties.insert().values(
                    scenario_id=scenario.id, property_id=property.id
                )
                db.session.execute(stmt)

        db.session.commit()
        return scenario

    @staticmethod
    def calculate_scenario_results(
        scenario_id: str, property_id: Optional[str] = None, term_years: int = 30
    ) -> Dict[str, Any]:
        scenario = ScenarioEngine.get_scenario(scenario_id)
        if not scenario:
            return {"error": "Scenario not found"}
        
        if hasattr(scenario, "term_years") and scenario.term_years:
            term_years = scenario.term_years
        
        if not property_id:
            return {"error": "property_id parameter is required"}
        
        user_id = Budgeting.get_target_user_id()

        properties_query = get_properties(FilterParams(id=property_id, owner_id=user_id))
        property_obj = db.session.execute(properties_query).scalars().first() 
        
        if not property_obj:
            return {"error": f"Property {property_id} not found or access denied"}
        property_data = {
            "property_value": property_obj.current_value or 0,
            "deposit_amount": property_obj.deposit_amount or 0,
            "rental_income": property_obj.weekly_rent or 0,
            "address": getattr(property_obj, 'address', 'Unknown Address'),
        }
        
        result = ScenarioCalculator.calculate_scenario(
            scenario, property_data, term_years
        )
        
        single_result = {
            "property_id": str(property_obj.id),
            "property_name": property_data["address"],
            "results": result,
        }
        graph_data = ScenarioGraphGenerator.generate_graph_data(result, term_years)
        scope_data = ScenarioGraphGenerator.generate_scope_data(result)
        
        return {
            "properties": [single_result],
            "graph_data": graph_data,
            "scope_data": scope_data,
        }

    @staticmethod
    def aggregate_results(results: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Aggregate results from multiple properties"""
        if not results:
            return {}

        # For simplicity, sum all values across properties
        aggregated = {
            "initial_total_cost": 0,
            "initial_loan": 0,
            "initial_lvr": 0,
            "annual_results": [],
            "borrowing_capacity": 0,
            "final_equity": 0,
            "final_property_value": 0,
            "final_passive_income": 0,
            "total_interest_paid": 0,
            "cumulative_cashflow": 0,
        }

        # Initialize annual results structure
        if results and "annual_results" in results[0]["results"]:
            num_years = len(results[0]["results"]["annual_results"])
            aggregated["annual_results"] = [
                {
                    "year": i + 1,
                    "property_value": 0,
                    "rent": 0,
                    "expenses": 0,
                    "interest": 0,
                    "principal_payment": 0,
                    "net_cashflow": 0,
                    "cumulative_cashflow": 0,
                    "remaining_loan": 0,
                    "equity": 0,
                    "passive_income": 0,
                    "lvr": 0,
                }
                for i in range(num_years)
            ]

        # Sum values across all properties
        for result in results:
            aggregated["initial_total_cost"] += result["results"].get(
                "initial_total_cost", 0
            )
            aggregated["initial_loan"] += result["results"].get("initial_loan", 0)
            aggregated["borrowing_capacity"] += result["results"].get(
                "borrowing_capacity", 0
            )
            aggregated["final_equity"] += result["results"].get("final_equity", 0)
            aggregated["final_property_value"] += result["results"].get(
                "final_property_value", 0
            )
            aggregated["final_passive_income"] += result["results"].get(
                "final_passive_income", 0
            )
            aggregated["total_interest_paid"] += result["results"].get(
                "total_interest_paid", 0
            )
            aggregated["cumulative_cashflow"] += result["results"].get(
                "cumulative_cashflow", 0
            )

            # Sum annual results
            if "annual_results" in result["results"]:
                for i, year_data in enumerate(result["results"]["annual_results"]):
                    if i < len(aggregated["annual_results"]):
                        aggregated["annual_results"][i]["property_value"] += (
                            year_data.get("property_value", 0)
                        )
                        aggregated["annual_results"][i]["rent"] += year_data.get(
                            "rent", 0
                        )
                        aggregated["annual_results"][i]["expenses"] += year_data.get(
                            "expenses", 0
                        )
                        aggregated["annual_results"][i]["interest"] += year_data.get(
                            "interest", 0
                        )
                        aggregated["annual_results"][i]["principal_payment"] += (
                            year_data.get("principal_payment", 0)
                        )
                        aggregated["annual_results"][i]["net_cashflow"] += (
                            year_data.get("net_cashflow", 0)
                        )
                        aggregated["annual_results"][i]["cumulative_cashflow"] += (
                            year_data.get("cumulative_cashflow", 0)
                        )
                        aggregated["annual_results"][i]["remaining_loan"] += (
                            year_data.get("remaining_loan", 0)
                        )
                        aggregated["annual_results"][i]["equity"] += year_data.get(
                            "equity", 0
                        )
                        aggregated["annual_results"][i]["passive_income"] += (
                            year_data.get("passive_income", 0)
                        )

        # Calculate average LVR
        total_property_value = sum(
            [r["results"].get("initial_total_cost", 0) for r in results]
        )
        if total_property_value > 0:
            aggregated["initial_lvr"] = (
                aggregated["initial_loan"] / total_property_value
            )

        return aggregated

    @staticmethod
    def update_scenario(scenario_id: str, data: ScenarioUpdate) -> Optional[Scenario]:
        """Update an existing scenario"""
        scenario = Scenario.query.get(scenario_id)
        if not scenario:
            return None

        # Update basic fields
        if data.name is not None:
            scenario.name = data.name
        if hasattr(data, "term_years") and data.term_years is not None:
            scenario.term_years = data.term_years

        # Update assumption if provided
        if data.assumption:
            if scenario.assumption:
                # Update existing assumption
                assumption_data = data.assumption.dict()
                for key, value in assumption_data.items():
                    setattr(scenario.assumption, key, value)
            else:
                # Create new assumption
                assumption_data = data.assumption.dict()
                assumption_data["scenario_id"] = scenario.id
                assumption = ScenarioAssumption(**assumption_data)
                db.session.add(assumption)

        # Update properties if provided
        if data.property_ids is not None:
            # Clear existing properties
            db.session.execute(
                scenario_properties.delete().where(
                    scenario_properties.c.scenario_id == scenario_id
                )
            )
            # Add new properties
            for property_id in data.property_ids:
                stmt = scenario_properties.insert().values(
                    scenario_id=scenario_id, property_id=property_id
                )
                db.session.execute(stmt)

        db.session.commit()
        return scenario

    @staticmethod
    def delete_scenario(scenario_id: str) -> bool:
        """Delete a scenario and its related data"""
        scenario = Scenario.query.get(scenario_id)
        if not scenario:
            return False

        # Delete will cascade to assumption and responses due to cascade="all, delete-orphan"
        db.session.delete(scenario)
        db.session.commit()
        return True

    @staticmethod
    def add_scenario_response(
        scenario_id: str, data: ScenarioResponseCreate
    ) -> Optional[ScenarioResponses]:
        """Add a response to a scenario"""
        scenario = Scenario.query.get(scenario_id)
        if not scenario:
            return None

        response_data = data.dict()
        response_data["scenario_id"] = scenario_id
        response = ScenarioResponses(**response_data)

        db.session.add(response)
        db.session.commit()
        return response

    @staticmethod
    def get_scenario_responses(scenario_id: str) -> List[ScenarioResponses]:
        """Get all responses for a scenario"""
        return ScenarioResponses.query.filter(
            ScenarioResponses.scenario_id == scenario_id
        ).all()

    @staticmethod
    def get_scenario_response(response_id: str) -> Optional[ScenarioResponses]:
        """Get a specific response by ID"""
        return ScenarioResponses.query.get(response_id)

    @staticmethod
    def update_scenario_response(
        response_id: str, data: ScenarioResponseCreate
    ) -> Optional[ScenarioResponses]:
        """Update a scenario response"""
        response = ScenarioResponses.query.get(response_id)
        if not response:
            return None

        update_data = data.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(response, key, value)

        db.session.commit()
        return response

    @staticmethod
    def delete_scenario_response(response_id: str) -> bool:
        """Delete a scenario response"""
        response = ScenarioResponses.query.get(response_id)
        if not response:
            return False

        db.session.delete(response)
        db.session.commit()
        return True

    @staticmethod
    def compare_scenarios(
        scenario_ids: List[str],
        property_ids: Optional[List[str]] = None,
        term_years: int = 30,
    ) -> Dict[str, Any]:
        # Compare multiple scenarios for specific properties
        comparisons = []
        scenarios = [] 
        for scenario_id in scenario_ids:
            scenario = ScenarioEngine.get_scenario(scenario_id)
            if scenario:
                scenarios.append(scenario)

        if not scenarios:
            return {"comparisons": []}
        
        for scenario in scenarios:
            if property_ids:
                results = ScenarioEngine.calculate_scenario_for_properties(
                    str(scenario.id), property_ids, term_years
                )
            else:
                results = ScenarioEngine.calculate_scenario_results(
                    str(scenario.id), None, term_years
                )
            if "aggregated" in results:
                result_data = results["aggregated"]
            elif "properties" in results and len(results["properties"]) > 0:
                result_data = results["properties"][0]["results"]
            else:
                result_data = {}

            comparisons.append(
                {
                    "scenario_id": str(scenario.id),
                    "scenario_name": scenario.name,
                    "results": result_data,
                    "graph_data": results.get("graph_data", {}),
                }
            )

        return {"comparisons": comparisons}
    
    @staticmethod
    def calculate_scenario_for_properties(
        scenario_id: str, 
        property_ids: List[str],
        term_years: int = 30
    ) -> Dict[str, Any]:
        scenario = ScenarioEngine.get_scenario(scenario_id)
        if not scenario:
            return {"error": "Scenario not found"}
        
        user_id = Budgeting.get_target_user_id()
        if hasattr(scenario, "term_years") and scenario.term_years:
            term_years = scenario.term_years
        valid_properties = []
        for property_id in property_ids:
            properties_query = get_properties(FilterParams(id=property_id, owner_id=user_id))
            property_obj = db.session.execute(properties_query).scalars().first()  # ✅ FIX 2: Use scalars().first()
            
            if not property_obj:
                return {"error": f"Property {property_id} not found or access denied"}
            
            valid_properties.append(property_obj) 
        
        if not valid_properties:
            return {"error": "No valid properties found"}
        results = []
        for property_obj in valid_properties:
            property_result = ScenarioEngine.calculate_scenario_results(
                scenario_id=scenario_id,
                property_id=str(property_obj.id),
                term_years=term_years
            )
            if property_result and "properties" in property_result and property_result["properties"]:
                results.append(property_result["properties"][0])
        
        if not results:
            return {"error": "No results calculated"}
        
        response_data = {
            "scenario_id": scenario_id,
            "scenario_name": scenario.name,
            "properties": results,
        }
        
        if len(results) > 1:
            results_for_aggregation = [{"results": item["results"]} for item in results]
            aggregated = ScenarioEngine.aggregate_results(results_for_aggregation)
            response_data["aggregated"] = aggregated
            response_data["graph_data"] = ScenarioGraphGenerator.generate_graph_data(aggregated, term_years)
            response_data["scope_data"] = ScenarioGraphGenerator.generate_scope_data(aggregated)
        else:
            response_data["graph_data"] = ScenarioGraphGenerator.generate_graph_data(results[0]["results"], term_years)
            response_data["scope_data"] = ScenarioGraphGenerator.generate_scope_data(results[0]["results"])
        
        return response_data


def create_scenario(data: ScenarioCreate) -> ScenarioResponse:
    scenario = ScenarioEngine.create_scenario(data)
    return ScenarioResponse.from_orm(scenario)


def get_scenario(scenario_id: str) -> Optional[ScenarioResponse]:
    scenario = ScenarioEngine.get_scenario(scenario_id)
    return ScenarioResponse.from_orm(scenario) if scenario else None


def get_user_scenarios(user_id: str) -> List[ScenarioResponse]:
    scenarios = ScenarioEngine.get_user_scenarios(user_id)
    return [ScenarioResponse.from_orm(scenario) for scenario in scenarios]


def update_scenario(
    scenario_id: str, data: ScenarioUpdate
) -> Optional[ScenarioResponse]:
    scenario = ScenarioEngine.update_scenario(scenario_id, data)
    return ScenarioResponse.from_orm(scenario) if scenario else None


def delete_scenario(scenario_id: str) -> bool:
    return ScenarioEngine.delete_scenario(scenario_id)


def add_scenario_response(
    scenario_id: str, data: ScenarioResponseCreate
) -> Optional[ScenarioEngineResponse]:
    response = ScenarioEngine.add_scenario_response(scenario_id, data)
    return ScenarioEngineResponse.from_orm(response) if response else None


def get_scenario_responses(scenario_id: str) -> List[ScenarioEngineResponse]:
    responses = ScenarioEngine.get_scenario_responses(scenario_id)
    return [ScenarioEngineResponse.from_orm(response) for response in responses]


def calculate_scenario_results(
    scenario_id: str, property_id: Optional[str] = None
) -> Dict[str, Any]:
    return ScenarioEngine.calculate_scenario_results(scenario_id, property_id)


def compare_scenarios(
    scenario_ids: List[str],
    property_ids: Optional[List[str]] = None,
    term_years: int = 30,
) -> Dict[str, Any]:
    return ScenarioEngine.compare_scenarios(scenario_ids, property_ids, term_years)


def get_comprehensive_comparison(
    scenario_ids: List[str],
    property_ids: Optional[List[str]] = None,
    term_years: int = 30,
) -> Dict[str, Any]:
    comparisons = ScenarioEngine.compare_scenarios(
        scenario_ids, property_ids, term_years
    )
    graph_data = ScenarioGraphGenerator.generate_comprehensive_comparison_data(
        comparisons.get("comparisons", []), term_years
    )
    return {"graph_data": graph_data}


def get_metric_comparison(
    scenario_ids: List[str],
    metric_type: str,
    property_ids: Optional[List[str]] = None,
    term_years: int = 30,
) -> Dict[str, Any]:
    comparisons = ScenarioEngine.compare_scenarios(
        scenario_ids, property_ids, term_years
    )
    years = list(range(2025, 2025 + term_years + 1, 5))
    datasets = []

    for comparison in comparisons.get("comparisons", []):
        annual_results = comparison.get("results", {}).get("annual_results", [])
        values = []

        for i, year in enumerate(years):
            year_index = min(i * 5, len(annual_results) - 1) if annual_results else 0

            if year_index < len(annual_results):
                year_data = annual_results[year_index]

                if metric_type == "portfolio_value":
                    values.append(year_data.get("property_value", 0))
                elif metric_type == "passive_income":
                    values.append(year_data.get("passive_income", 0))
                elif metric_type == "cumulative_cashflow":
                    values.append(year_data.get("cumulative_cashflow", 0))
                elif metric_type == "total_debt":
                    values.append(year_data.get("remaining_loan", 0))
                else:
                    values.append(0)
            else:
                values.append(0)

        datasets.append(
            {
                "label": comparison.get("scenario_name", "Unknown Scenario"),
                "data": values,
                "scenario_id": comparison.get("scenario_id"),
            }
        )
    metric_config = {
        "portfolio_value": {
            "title": "Portfolio Value Comparison",
            "y_axis_label": "Value ($)",
        },
        "passive_income": {
            "title": "Passive Income Comparison",
            "y_axis_label": "Annual Income ($)",
        },
        "cumulative_cashflow": {
            "title": "Cumulative Cashflow Comparison",
            "y_axis_label": "Cashflow ($)",
        },
        "total_debt": {"title": "Total Debt Comparison", "y_axis_label": "Debt ($)"},
    }

    config = metric_config.get(
        metric_type, {"title": "Comparison", "y_axis_label": "Value"}
    )

    return {
        "years": years,
        "datasets": datasets,
        "title": config["title"],
        "y_axis_label": config["y_axis_label"],
        "max_value": max(
            [max(dataset["data"]) for dataset in datasets if dataset["data"]]
        )
        * 1.1
        if datasets
        else 0,
    }

def calculate_scenario_for_specific_properties(scenario_id: str, property_ids: List[str]) -> Dict[str, Any]:
    return ScenarioEngine.calculate_scenario_for_properties(scenario_id, property_ids)