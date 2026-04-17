from pathlib import Path

from flask import Blueprint, current_app, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from database import db
from models.drug import Drug
from models.interaction import Interaction
from models.prescription import Prescription
from models.prescription_drug import PrescriptionDrug
from services.drug_extraction_service import extract_drugs
from services.drug_interaction_service import DrugInteractionService
from services.ocr_service import OCRService, save_output_text
from utils.file_handler import generate_unique_filename
from utils.validators import allowed_file


prescription_bp = Blueprint("prescription", __name__)


@prescription_bp.post("/upload")
@jwt_required()
def upload_prescription():
    try:
        user_id = int(get_jwt_identity())
        file = request.files.get("file")

        if not file or not file.filename:
            return jsonify({"message": "Prescription image file is required."}), 400

        if not allowed_file(file.filename):
            return jsonify({"message": "Only image files are allowed."}), 400

        unique_filename = generate_unique_filename(file.filename)
        upload_path = Path(current_app.config["UPLOAD_FOLDER"]) / unique_filename
        processed_path = Path(current_app.config["PROCESSED_FOLDER"]) / unique_filename
        output_path = Path(current_app.config["OUTPUT_FOLDER"]) / f"{Path(unique_filename).stem}.txt"

        file.save(upload_path)

        prescription = Prescription(
            user_id=user_id,
            original_filename=file.filename,
            stored_filename=unique_filename,
            upload_path=str(upload_path),
            processed_path=str(processed_path),
            output_path=str(output_path),
            status="processing",
        )
        db.session.add(prescription)
        db.session.flush()

        ocr_service = OCRService(current_app.config)
        processed_image_path = ocr_service.preprocess_image(upload_path, processed_path)
        extracted_text = ocr_service.extract_text(processed_image_path)
        save_output_text(output_path, extracted_text)

        extracted_drugs = extract_drugs(extracted_text)
        interaction_service = DrugInteractionService(current_app.config)
        interactions = interaction_service.check_interactions(extracted_drugs)

        prescription.extracted_text = extracted_text
        prescription.status = "completed"

        drug_records = []
        for drug_name in extracted_drugs:
            drug = Drug.query.filter_by(name=drug_name).first()
            if not drug:
                drug = Drug(name=drug_name, source="ocr")
                db.session.add(drug)
                db.session.flush()
            mapping = PrescriptionDrug(prescription_id=prescription.id, drug_id=drug.id)
            db.session.add(mapping)
            drug_records.append(drug)

        for interaction_data in interactions:
            drug_a = Drug.query.filter_by(name=interaction_data["drug_a"]).first()
            drug_b = Drug.query.filter_by(name=interaction_data["drug_b"]).first()
            if not drug_a or not drug_b:
                continue
            existing = Interaction.query.filter_by(
                drug_a_id=drug_a.id,
                drug_b_id=drug_b.id,
                description=interaction_data["description"],
            ).first()
            if not existing:
                db.session.add(
                    Interaction(
                        drug_a_id=drug_a.id,
                        drug_b_id=drug_b.id,
                        severity=interaction_data["severity"],
                        description=interaction_data["description"],
                        source=interaction_data["source"],
                    )
                )

        db.session.commit()

        return (
            jsonify(
                {
                    "message": "Prescription processed successfully.",
                    "prescription": prescription.to_dict(),
                    "drugs": [drug.to_dict_basic() for drug in drug_records],
                    "interactions": interactions,
                }
            ),
            201,
        )
    except Exception as exc:
        db.session.rollback()
        return jsonify({"message": "Failed to process prescription.", "error": str(exc)}), 500


@prescription_bp.get("/<int:prescription_id>")
@jwt_required()
def get_prescription(prescription_id):
    try:
        user_id = int(get_jwt_identity())
        prescription = Prescription.query.filter_by(id=prescription_id, user_id=user_id).first()
        if not prescription:
            return jsonify({"message": "Prescription not found."}), 404

        interactions = []
        drug_names = [mapping.drug.name for mapping in prescription.prescription_drugs if mapping.drug]
        if len(drug_names) >= 2:
            interaction_service = DrugInteractionService(current_app.config)
            interactions = interaction_service.check_interactions(drug_names)

        return jsonify({"prescription": prescription.to_dict(), "interactions": interactions}), 200
    except Exception as exc:
        return jsonify({"message": "Failed to fetch prescription.", "error": str(exc)}), 500


@prescription_bp.get("/history")
@jwt_required()
def get_history():
    try:
        user_id = int(get_jwt_identity())
        prescriptions = (
            Prescription.query.filter_by(user_id=user_id)
            .order_by(Prescription.created_at.desc())
            .all()
        )
        return jsonify({"history": [item.to_dict() for item in prescriptions]}), 200
    except Exception as exc:
        return jsonify({"message": "Failed to fetch prescription history.", "error": str(exc)}), 500
