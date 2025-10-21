from datetime import datetime
from backend.user.models.common import PkModel
from backend.extensions import db
from sqlalchemy import ForeignKey
from sqlalchemy.orm import relationship


class Snapshot(PkModel):
    __tablename__ = "snapshots"

    user_id = db.Column(db.String(255), ForeignKey("users.id"), nullable=False)
    category = db.Column(db.String(50), nullable=False)  
    data = db.Column(db.JSON, nullable=False)  

    pdf_path = db.Column(db.String(255), nullable=True)
    snapshot_timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship("User", back_populates="snapshots")
