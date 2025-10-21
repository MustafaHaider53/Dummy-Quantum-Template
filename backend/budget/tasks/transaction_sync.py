from celery import shared_task
from backend.models.basiq_user import BasiqUser
from backend.logic.transaction_logic import sync_transactions_for_user
from backend.extensions import db
from flask import current_app

@shared_task(bind=True)
def sync_all_users_transactions(self):
    """Celery task to sync transactions for all users with Basiq integration"""
    try:
        # Get all users who have Basiq integration set up
        basiq_users = BasiqUser.query.all()
        
        results = []
        for basiq_user in basiq_users:
            try:
                result = sync_transactions_for_user(
                    app_user_id=basiq_user.user_id,
                    basiq_user_id=basiq_user.basiq_user_id
                )
                results.append({
                    "user_id": basiq_user.user_id,
                    "status": "success",
                    "result": result
                })
            except Exception as e:
                results.append({
                    "user_id": basiq_user.user_id,
                    "status": "error",
                    "error": str(e)
                })
        
        return {
            "total_users": len(basiq_users),
            "results": results
        }
    except Exception as e:
        current_app.logger.error(f"Failed to sync transactions: {str(e)}")
        raise self.retry(exc=e, countdown=60 * 5)  # Retry after 5 minutes on failure