from datetime import datetime

from database import db


class PrescriptionDrug(db.Model):
    __tablename__ = "prescription_drugs"

    id = db.Column(db.Integer, primary_key=True)
    prescription_id = db.Column(db.Integer, db.ForeignKey("prescriptions.id"), nullable=False)
    drug_id = db.Column(db.Integer, db.ForeignKey("drugs.id"), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    prescription = db.relationship("Prescription", back_populates="prescription_drugs")
    drug = db.relationship("Drug", back_populates="prescriptions")
