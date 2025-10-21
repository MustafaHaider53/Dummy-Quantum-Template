from datetime import datetime
from backend.extensions import db
from backend.budget.controllers.budgeting import Budgeting
from backend.portfolio.models import Property
from ..models.snapshot import Snapshot


class PortfolioSnapshotController:
    @staticmethod
    def calculate_snapshot(user_id: str) -> dict:
        properties = Property.query.filter_by(owner_id=user_id, is_delete=False).all()

        portfolio_value = sum([p.current_value or 0 for p in properties])
        total_equity = sum([(p.current_value or 0) - (p.loan_amount or 0) for p in properties])
        total_loans = sum([p.loan_amount or 0 for p in properties])
        total_cashflow = 0
        for prop in properties:
            current_value = prop.current_value or 0
            loan_amount = prop.loan_amount or 0
            weekly_rent = prop.weekly_rent or 0
            interest_rate = prop.interest_rate or 0

            annual_rent = weekly_rent * 52
            annual_interest = loan_amount * (interest_rate or 0)
            annual_cashflow = annual_rent - annual_interest - (prop.property_management or 0)

            total_cashflow += annual_cashflow

        lvr = (total_loans / portfolio_value) if portfolio_value else 0
        financials = Budgeting.calculate_surplus(frequency="Monthly", user_id=user_id)
        income = financials.get("total_income", 0)
        expenses = financials.get("total_expense", 0)
        monthly_cashflow = income - expenses
        goal_completion = "0%"  # TODO: replace when goal-tracking exists
        xp_level = "Quantum Explorer"  # TODO: replace with XP tracker
        certificate = "Q-Academy Lvl 0 Complete"

        return {
            "portfolio_value": round(portfolio_value, 2),
            "equity": round(total_equity, 2),
            "lvr": round(lvr, 2),
            "properties": len(properties),
            "status": "Positive" if monthly_cashflow >= 0 else "Negative",

            # Budgeting Tool integration
            "income": round(income, 2),
            "expenses": round(expenses, 2),
            "monthly_cashflow": round(monthly_cashflow, 2),

            # Placeholders
            "goal_completion": goal_completion,
            "xp_level": xp_level,
            "certificate": certificate,

            "snapshot_timestamp": datetime.utcnow().isoformat(),
        }

    @staticmethod
    def generate_snapshot(save: bool = False) -> dict:
        user_id = Budgeting.get_target_user_id()
        snapshot_data = PortfolioSnapshotController.calculate_snapshot(user_id)
        if "message" in snapshot_data:
            return snapshot_data
        if save:
            snapshot = Snapshot(
                user_id=user_id,
                category="PORTFOLIO",
                data=snapshot_data,
                snapshot_timestamp=datetime.utcnow(),
            )
            db.session.add(snapshot)
            db.session.commit()
            snapshot_data["id"] = snapshot.id
        return snapshot_data

    @staticmethod
    def get_snapshots() -> list:
        user_id = Budgeting.get_target_user_id()
        snapshots = (
            Snapshot.query.filter_by(user_id=user_id, category="PORTFOLIO")
            .order_by(Snapshot.snapshot_timestamp.desc())
            .all()
        )
        return [
            {
                "id": s.id,
                "category": s.category,
                "data": s.data,
                "snapshot_timestamp": s.snapshot_timestamp.isoformat(),
            }
            for s in snapshots
        ]

    @staticmethod
    def get_snapshot(snapshot_id: int) -> dict:
        snapshot = Snapshot.query.get(snapshot_id)
        if not snapshot or snapshot.category != "PORTFOLIO":
            return {"message": "Snapshot not found"}

        return {
            "id": snapshot.id,
            "category": snapshot.category,
            "data": snapshot.data,
            "snapshot_timestamp": snapshot.snapshot_timestamp.isoformat(),
        }
