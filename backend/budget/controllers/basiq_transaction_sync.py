from backend.models.income import Income
from backend.models.expense import Expense
from backend.extensions import db
from backend.services.basiq_intgration import BasiqIntegration
from flask import current_app
from datetime import datetime

def sync_transactions_for_user(app_user_id: int, basiq_user_id: str):
    basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
    access_token = basiq.generate_access_token()
    transactions = basiq.get_transactions(user_id=basiq_user_id, access_token=access_token).get("data", [])

    new_expenses = []
    new_incomes = []

    for txn in transactions:
        amount = float(txn.get("amount", 0))
        category = txn.get("description", "Uncategorized")
        txn_type = txn.get("direction")
        name = txn.get("reference") or txn.get("description")
        if txn_type == "debit":
            new_expenses.append(
                Expense(
                    user_id=app_user_id,
                    name=name,
                    amount=abs(amount),
                    category=category,
                    frequency="Monthly",
                    is_recurring=False,
                )
            )
        elif txn_type == "credit":
            new_incomes.append(
                Income(
                    user_id=app_user_id,
                    name=name,
                    amount=abs(amount),
                    category=category,
                    frequency="Monthly",
                    is_recurring=False,
                )
            )

    db.session.bulk_save_objects(new_expenses + new_incomes)
    db.session.commit()

    return {
        "added_expenses": len(new_expenses),
        "added_incomes": len(new_incomes)
    }
