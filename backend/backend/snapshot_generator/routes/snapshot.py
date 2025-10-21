from flask import Blueprint, jsonify, request
from ..controllers.portfolio_snapshot import PortfolioSnapshotController
from backend.user.middleware.auth_middleware import login_required

portfolio_snapshot_bp = Blueprint("snapshot", __name__, url_prefix="/api/v1")

@portfolio_snapshot_bp.route("/portfolio/summary", methods=["GET"])
@login_required
def portfolio_summary():
    result = PortfolioSnapshotController.generate_snapshot(save=False)
    return jsonify(result), 200

@portfolio_snapshot_bp.route("/portfolio/snapshot", methods=["POST"])
@login_required
def save_snapshot():
    result = PortfolioSnapshotController.generate_snapshot(save=True)
    return jsonify(result), 201

@portfolio_snapshot_bp.route("/portfolio/snapshots", methods=["GET"])
@login_required
def list_snapshots():
    result = PortfolioSnapshotController.get_snapshots()
    return jsonify(result), 200

@portfolio_snapshot_bp.route("/portfolio/snapshots/<int:snapshot_id>", methods=["GET"])
@login_required
def get_snapshot(snapshot_id):
    result = PortfolioSnapshotController.get_snapshot(snapshot_id)
    status_code = 200 if "id" in result else 404
    return jsonify(result), status_code
