from flask import Blueprint
from backend.budget.controllers.basiq_contoller import Basiq

webhook_bp = Blueprint('webhooks', __name__)

@webhook_bp.route('/basiq', methods=['POST'])
def basiq_webhook():
    return Basiq.handle_basiq_webhook()