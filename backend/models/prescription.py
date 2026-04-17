from datetime import datetime

from database import db


class Prescription(db.Model):
    __tablename__ = "prescriptions"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    original_filename = db.Column(db.String(255), nullable=False)
    stored_filename = db.Column(db.String(255), nullable=False, unique=True)
    upload_path = db.Column(db.String(500), nullable=False)
    processed_path = db.Column(db.String(500), nullable=True)
    output_path = db.Column(db.String(500), nullable=True)
    extracted_text = db.Column(db.Text, nullable=True)
    status = db.Column(db.String(50), default="uploaded", nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    user = db.relationship("User", back_populates="prescriptions")
    prescription_drugs = db.relationship(
        "PrescriptionDrug",
        back_populates="prescription",
        cascade="all, delete-orphan",
    )

    def to_dict(self):
        return {
            "id": self.id,
            "original_filename": self.original_filename,
            "stored_filename": self.stored_filename,
            "upload_path": self.upload_path,
            "processed_path": self.processed_path,
            "output_path": self.output_path,
            "extracted_text": self.extracted_text,
            "status": self.status,
            "created_at": self.created_at.isoformat(),
            "drugs": [mapping.drug.to_dict_basic() for mapping in self.prescription_drugs if mapping.drug],
        }
