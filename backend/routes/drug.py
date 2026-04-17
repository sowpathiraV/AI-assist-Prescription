from flask import Blueprint, current_app, jsonify, request
from flask_jwt_extended import jwt_required

from services.drug_interaction_service import DrugInteractionService


drug_bp = Blueprint("drug", __name__)


@drug_bp.post("/check-interactions")
@jwt_required()
def check_interactions():
    try:
        data = request.get_json() or {}
        drugs = data.get("drugs") or []

        if not isinstance(drugs, list) or not all(isinstance(drug, str) for drug in drugs):
            return jsonify({"message": "The drugs field must be a list of drug names."}), 400

        service = DrugInteractionService(current_app.config)
        interactions = service.check_interactions([drug.strip().title() for drug in drugs if drug.strip()])

        return jsonify({"drugs": drugs, "interactions": interactions}), 200
    except Exception as exc:
        return jsonify({"message": "Failed to check interactions.", "error": str(exc)}), 500
