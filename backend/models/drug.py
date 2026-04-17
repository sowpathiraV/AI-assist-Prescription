from datetime import datetime

from database import db


class Drug(db.Model):
    __tablename__ = "drugs"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), unique=True, nullable=False, index=True)
    source = db.Column(db.String(50), default="ocr", nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    prescriptions = db.relationship("PrescriptionDrug", back_populates="drug", cascade="all, delete-orphan")
    interactions_a = db.relationship(
        "Interaction",
        foreign_keys="Interaction.drug_a_id",
        back_populates="drug_a",
        cascade="all, delete-orphan",
    )
    interactions_b = db.relationship(
        "Interaction",
        foreign_keys="Interaction.drug_b_id",
        back_populates="drug_b",
        cascade="all, delete-orphan",
    )

    def to_dict_basic(self):
        return {
            "id": self.id,
            "name": self.name,
            "source": self.source,
        }
