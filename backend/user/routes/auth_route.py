from flask import Blueprint, request, jsonify
from ..extensions import db
from backend.user.controllers.auth_controller import (
    signup_user,
    login_user,
    forgot_password,
    reset_password
)
from backend.user.schema.auth import LoginRequest, SignupRequest  # Import Pydantic models

auth_bp = Blueprint("auth_router", __name__)

@auth_bp.route('/signin', methods=['POST'])
def handle_login():
    try:
        data = LoginRequest(**request.get_json())  # Pydantic validation
        return jsonify(login_user(data))
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@auth_bp.route('/signup', methods=['POST'])
def handle_signup():
    try:
        # Validate input with Pydantic
        data = SignupRequest(**request.get_json())

        # Pass the database session to your controller
        result = signup_user(data, db.session)

        return jsonify(result), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400