# webhooks/basiq_webhook.py
from flask import current_app
from backend.extensions import db
from ..models.expense import Expense
from ..models.income import Income
from ..models.basiq_user import BasiqUser
from ..services.basiq_intgration import BasiqIntegration
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class BasiqWebhookHandler:
    @staticmethod
    def handle_webhook(payload):
        try:
            event_type = payload.get("type")
            if event_type == "transaction.updated":
                BasiqWebhookHandler._handle_transaction_update(payload)
            elif event_type == "connection.updated":
                BasiqWebhookHandler._handle_connection_update(payload)
            elif event_type == "job.updated":
                BasiqWebhookHandler._handle_job_update(payload)
            else:
                logger.info(f"Unhandled webhook event: {event_type}")
        except Exception as e:
            logger.error(f"Webhook processing error: {str(e)}")
            raise

    @staticmethod
    def _handle_transaction_update(payload):
        transaction_data = payload.get("data", {})
        user_id = transaction_data.get("links", {}).get("user")
        if not user_id:
            logger.warning("No user ID in transaction webhook")
            return
        basiq_user = BasiqUser.query.filter_by(basiq_user_id=user_id).first()
        if not basiq_user:
            logger.warning(f"No local user found for Basiq user: {user_id}")
            return
        BasiqWebhookHandler._import_single_transaction(
            basiq_user.user_id, transaction_data
        )

    @staticmethod
    def _handle_connection_update(payload):
        connection_data = payload.get("data", {})
        status = connection_data.get("status")
        user_id = connection_data.get("links", {}).get("user")
        
        if status == "active" and user_id:
            logger.info(f"Connection active for user {user_id}, importing data...")
            basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
            access_token = basiq.generate_access_token()
            BasiqWebhookHandler._import_all_user_transactions(user_id, access_token)

    @staticmethod
    def _handle_job_update(payload):
        job_data = payload.get("data", {})
        job_type = job_data.get("type")
        job_status = job_data.get("status")
        user_id = job_data.get("links", {}).get("user")
        
        if job_type == "transaction" and job_status == "success" and user_id:
            logger.info(f"Transaction job completed for user {user_id}")
            basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
            access_token = basiq.generate_access_token()
            BasiqWebhookHandler._import_all_user_transactions(user_id, access_token)

    @staticmethod
    def _import_all_user_transactions(basiq_user_id, access_token):
        try:
            basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
            accounts = basiq.get_account_list(basiq_user_id, access_token)
            for account in accounts.get("data", []):
                BasiqWebhookHandler._import_account_transactions(
                    basiq_user_id, account["id"], access_token
                )
            logger.info(f"Completed bulk import for user {basiq_user_id}")
        except Exception as e:
            logger.error(f"Bulk import error for user {basiq_user_id}: {str(e)}")

    @staticmethod
    def _import_account_transactions(basiq_user_id, account_id, access_token):
        try:
            basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
            transactions_data = basiq.list_transactions(
                basiq_user_id, access_token, limit=500
            )
            if transactions_data:
                basiq_user = BasiqUser.query.filter_by(basiq_user_id=basiq_user_id).first()
                
                if basiq_user and transactions_data.get("data"):
                    BasiqWebhookHandler._save_transactions_batch(
                        basiq_user.user_id, transactions_data["data"]
                    )
        except Exception as e:
            logger.error(f"Account transaction import error: {str(e)}")

    @staticmethod
    def _import_single_transaction(internal_user_id, transaction_data):
        BasiqWebhookHandler._save_transactions_batch(
            internal_user_id, [transaction_data]
        )

    @staticmethod
    def _save_transactions_batch(internal_user_id, transactions):
        for transaction in transactions:
            amount = float(transaction.get("amount", 0))
            description = transaction.get("description", "Bank Transaction")
            transaction_type = transaction.get("type", "payment")
            category = transaction.get("subClass", {}).get("title", "Uncategorized") if transaction.get("subClass", {}) else "Uncategorized"
            transaction_id = transaction.get("id")
            transaction_date = transaction.get("transactionDate")
            # if BasiqWebhookHandler._transaction_exists(internal_user_id, transaction_id):
            #     continue
            try:
                if transaction_date:
                    transaction_dt = datetime.fromisoformat(
                        transaction_date.replace('Z', '+00:00')
                    )
                else:
                    transaction_dt = datetime.utcnow()
            except:
                transaction_dt = datetime.utcnow()
            if amount > 0:
                BasiqWebhookHandler._create_income(
                    internal_user_id, description, amount, category, 
                    transaction_id, transaction_dt
                )
            else:
                BasiqWebhookHandler._create_expense(
                    internal_user_id, description, abs(amount), category, 
                    transaction_id, transaction_dt
                )
        
        db.session.commit()
    @staticmethod
    def _transaction_exists(user_id, transaction_id):
        return db.session.query(
            Expense.query.filter_by(
                transaction_id=transaction_id, 
                user_id=user_id
            ).exists()
        ).scalar() or db.session.query(
            Income.query.filter_by(
                transaction_id=transaction_id, 
                user_id=user_id
            ).exists()
        ).scalar()

    @staticmethod
    def _create_income(user_id, description, amount, category, transaction_id, transaction_date):
        income = Income(
            user_id=user_id,
            created_by_user_id=user_id,
            name=description,
            amount=amount,
            category=category,
            is_recurring=False,
            frequency="Monthly",
            # source="bank_import",
            # transaction_id=transaction_id,
            created_at=transaction_date
        )
        db.session.add(income)
        logger.info(f"Created income: {description} - ${amount}")

    @staticmethod
    def _create_expense(user_id, description, amount, category, transaction_id, transaction_date):
        essential_categories = ['housing', 'utilities', 'insurance', 'healthcare', 'groceries']
        is_essential = any(essential_cat in category.lower() for essential_cat in essential_categories)
        
        expense = Expense(
            user_id=user_id,
            created_by_user_id=user_id,
            name=description,
            amount=amount,
            category=category,
            is_recurring=False,
            is_essential=is_essential,
            is_debt_payment=False,
            # frequency="Monthly",
            # source="bank_import",
            # transaction_id=transaction_id,
            created_at=transaction_date
        )
        db.session.add(expense)
        logger.info(f"Created expense: {description} - ${amount}")
    