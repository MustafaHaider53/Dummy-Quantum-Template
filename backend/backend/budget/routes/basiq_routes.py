from flask import Blueprint, g
from backend.budget.controllers.basiq_contoller import Basiq
from backend.utilities.permissions import permission_required
from ...user.middleware.auth_middleware import login_required
from backend.extensions import db

basiq_bp = Blueprint('basiq', __name__,url_prefix="/api/v1")

@basiq_bp.route('/sync_bank', methods=['POST'])
@login_required
@permission_required('bank_sync', db.session)
def sync_bank_data():
    return Basiq.sync_bank_data()

@basiq_bp.route('/link_bank', methods=['POST'])
@login_required
@permission_required('link_bank', db.session)
def link_bank():
    return Basiq.integrate_bank_details()

@basiq_bp.route('/unlink_bank', methods=['GET'])
@login_required
@permission_required('unlink_bank', db.session)
def unlink_bank():
    return Basiq.unlink_bank()