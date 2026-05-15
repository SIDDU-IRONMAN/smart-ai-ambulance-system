from sqlalchemy.orm import Session
from app.models.all_models import Ambulance, Emergency, User
from app.schemas.emergency import EmergencyRequest
import uuid

def get_available_ambulances(db: Session):
    return db.query(Ambulance).filter(Ambulance.status == "available").all()

def create_emergency_record(db: Session, request: EmergencyRequest, ambulance_id: int = None):
    db_emergency = Emergency(
        request_id=str(uuid.uuid4()),
        latitude=request.latitude,
        longitude=request.longitude,
        emergency_type=request.emergency_type,
        status="dispatched" if ambulance_id else "pending",
        ambulance_id=ambulance_id
    )
    db.add(db_emergency)
    db.commit()
    db.refresh(db_emergency)
    return db_emergency

def update_ambulance_status(db: Session, ambulance_id: int, status: str):
    db_ambulance = db.query(Ambulance).filter(Ambulance.id == ambulance_id).first()
    if db_ambulance:
        db_ambulance.status = status
        db.commit()
    return db_ambulance
