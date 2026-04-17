from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token

from database import db
from models.user import User
from utils.validators import validate_password


auth_bp = Blueprint("auth", __name__)


@auth_bp.post("/register")
def register():
    try:
        data = request.get_json() or {}
        name = (data.get("name") or "").strip()
        email = (data.get("email") or "").strip().lower()
        password = data.get("password") or ""

        if not name or not email or not password:
            return jsonify({"message": "Name, email, and password are required."}), 400

        password_error = validate_password(password)
        if password_error:
            return jsonify({"message": password_error}), 400

        existing_user = User.query.filter_by(email=email).first()
        if existing_user:
            return jsonify({"message": "An account with this email already exists."}), 409

        user = User(name=name, email=email)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()

        token = create_access_token(identity=str(user.id))
        return jsonify({"message": "Registration successful.", "token": token, "user": user.to_dict()}), 201
    except Exception as exc:
        db.session.rollback()
        return jsonify({"message": "Failed to register user.", "error": str(exc)}), 500


@auth_bp.post("/login")
def login():
    try:
        data = request.get_json() or {}
        email = (data.get("email") or "").strip().lower()
        password = data.get("password") or ""

        if not email or not password:
            return jsonify({"message": "Email and password are required."}), 400

        user = User.query.filter_by(email=email).first()
        if not user or not user.check_password(password):
            return jsonify({"message": "Invalid email or password."}), 401

        token = create_access_token(identity=str(user.id))
        return jsonify({"message": "Login successful.", "token": token, "user": user.to_dict()}), 200
    except Exception as exc:
        return jsonify({"message": "Failed to log in.", "error": str(exc)}), 500
