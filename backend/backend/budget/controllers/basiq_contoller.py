from flask import g, current_app, request
from ..models.expense import Expense
from ..models.income import Income
from ..models.basiq_user import BasiqUser
from backend.extensions import db
from backend.utilities.exceptions import CustomException
from ..services.basiq_intgration import BasiqIntegration
from backend.budget.services.webhook import BasiqWebhookHandler
from .budgeting import Budgeting
from backend.user.models.user import User

class Basiq:
    @staticmethod
    def handle_basiq_webhook():
        try:
            payload = request.get_json()
            signature = request.headers.get('X-Signature')
            if not BasiqWebhookHandler.verify_signature(signature, payload):
                return {"error": "Invalid signature"}, 401
            BasiqWebhookHandler.handle_webhook(payload)
            return {"status": "success"}, 200
        except Exception as e:
            current_app.logger.error(f"Webhook endpoint error: {str(e)}")
            return {"error": "Webhook processing failed"}, 500
    
    @staticmethod
    def integrate_bank_details():
        app_user_id = g.user.id
        basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
        access_token = basiq.generate_access_token()
        users_list = basiq.get_user_list(access_token=access_token)
        existing_user = next(
            (
                user
                for user in users_list.get("data", [])
                if user["email"].lower() == g.user.email.lower()
            ),
            None,
        )
        if existing_user:
            user_id = existing_user["id"]
            consents = basiq.get_consents_list(user_id, access_token)
            accounts = basiq.get_account_list(user_id, access_token)
            if (
                consents.get("data")
                and any(
                    consent.get("status") == "active" for consent in consents["data"]
                )
                and (not accounts.get("data") or len(accounts["data"]) == 0)
            ):
                for consent in consents["data"]:
                    if consent.get("status") == "active":
                        basiq.delete_consent(user_id, consent["id"], access_token)
                auth_link = basiq.create_auth_link(
                    user_id=user_id,
                    mobile_number=g.user.phone_number,
                    access_token=access_token,
                )
                return {
                    "basiq_user_id": user_id,
                    "auth_link": auth_link.get("links")["public"],
                    "message": "Please try linking your accounts again",
                    "retry": True,
                }

        else:
            user = basiq.create_user(
                email=g.user.email,
                mobile_number=g.user.phone_number,
                access_token=access_token,
            )
            user_id = user["id"]
            basiq_user = BasiqUser(user_id = app_user_id, basiq_user_id=user_id)
            db.session.add(basiq_user)
        db.session.commit()

        auth_link = basiq.create_auth_link(
            user_id=user_id,
            mobile_number=g.user.phone_number,
            access_token=access_token,
        )
        return {
            "basiq_user_id": user_id,
            "auth_link": auth_link.get("links")["public"],
            "message": "Please complete the bank linking process",
        }
    
    @staticmethod
    def unlink_bank():
        basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
        access_token = basiq.generate_access_token()
        success = basiq.delete_user(
            g.user.basiq_user.basiq_user_id,
            access_token
        )
        if success:
            basiq_user_record = BasiqUser.query.filter_by(
                user_id=g.user.id
            ).first()
            
            if basiq_user_record:
                db.session.delete(basiq_user_record)
            g.user.basiq_user.basiq_user_id = None
            db.session.commit()
            return {
                'message': 'Bank integration successfully unlinked and all records cleaned',
                'status': 'success'
            }, 200
        else:
            return {
                'error': 'Failed to unlink bank integration from Basiq API'
            }, 400

    @staticmethod
    def sync_bank_data():
        target_user_id = g.user.id
        basiq_user = BasiqUser.query.filter_by(user_id=target_user_id).first()
        
        if not basiq_user:
            raise CustomException("No bank account linked", 400)
        basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
        access_token = basiq.generate_access_token()
        BasiqWebhookHandler._import_all_user_transactions(
            basiq_user.basiq_user_id, access_token
        )
        
        return {"detail": "Bank data sync completed successfully"}

    @staticmethod
    def check_bank_linking_status():
        target_user_id = g.user.id
        basiq_user = BasiqUser.query.filter_by(user_id=target_user_id).first()
        
        if not basiq_user:
            return {"status": "not_linked", "message": "No bank account linked"}
        
        basiq = BasiqIntegration(api_key=current_app.config["BASIQ_API_KEY"])
        access_token = basiq.generate_access_token()
        connections = basiq.get_connections_list(basiq_user.basiq_user_id, access_token)
        
        for connection in connections.get("data", []):
            status = connection.get("status")
            if status == "active":
                has_transactions = db.session.query(
                    Expense.query.filter_by(
                        user_id=target_user_id, 
                        source="bank_import"
                    ).exists()
                ).scalar()
                
                if not has_transactions:
                    BasiqWebhookHandler._import_all_user_transactions(
                        basiq_user.basiq_user_id, access_token
                    )
                
                return {
                    "status": "completed", 
                    "message": "Bank accounts linked and data imported"
                }
            elif status in ["failed", "disconnected", "invalid"]:
                return {
                    "status": "failed", 
                    "message": f"Connection failed: {status}"
                }
        
        return {"status": "pending", "message": "Waiting for bank connection"}