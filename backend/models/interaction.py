from datetime import datetime

from database import db


class Interaction(db.Model):
    __tablename__ = "interactions"

    id = db.Column(db.Integer, primary_key=True)
    drug_a_id = db.Column(db.Integer, db.ForeignKey("drugs.id"), nullable=False)
    drug_b_id = db.Column(db.Integer, db.ForeignKey("drugs.id"), nullable=False)
    severity = db.Column(db.String(50), nullable=False)
    description = db.Column(db.Text, nullable=False)
    source = db.Column(db.String(50), default="mock", nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    drug_a = db.relationship("Drug", foreign_keys=[drug_a_id], back_populates="interactions_a")
    drug_b = db.relationship("Drug", foreign_keys=[drug_b_id], back_populates="interactions_b")

    def to_dict(self):
        return {
            "id": self.id,
            "drug_a": self.drug_a.name if self.drug_a else None,
            "drug_b": self.drug_b.name if self.drug_b else None,
            "severity": self.severity,
            "description": self.description,
            "source": self.source,
            "created_at": self.created_at.isoformat(),
        }
