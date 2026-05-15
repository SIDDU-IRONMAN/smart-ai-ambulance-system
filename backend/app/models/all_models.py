from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.db.session import Base
import datetime
import enum

class AmbulanceStatus(str, enum.Enum):
    AVAILABLE = "available"
    BUSY = "busy"
    MAINTENANCE = "maintenance"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    phone_number = Column(String)
    hashed_password = Column(String)
    
    emergencies = relationship("Emergency", back_populates="user")

class Ambulance(Base):
    __tablename__ = "ambulances"

    id = Column(Integer, primary_key=True, index=True)
    ambulance_id = Column(String, unique=True, index=True) # e.g., AMB-001
    plate_number = Column(String, unique=True)
    status = Column(Enum(AmbulanceStatus), default=AmbulanceStatus.AVAILABLE)
    current_latitude = Column(Float)
    current_longitude = Column(Float)
    driver_name = Column(String)
    contact_number = Column(String)

    emergencies = relationship("Emergency", back_populates="ambulance")

class Emergency(Base):
    __tablename__ = "emergencies"

    id = Column(Integer, primary_key=True, index=True)
    request_id = Column(String, unique=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    ambulance_id = Column(Integer, ForeignKey("ambulances.id"), nullable=True)
    
    latitude = Column(Float)
    longitude = Column(Float)
    emergency_type = Column(String)
    status = Column(String) # pending, dispatched, completed
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="emergencies")
    ambulance = relationship("Ambulance", back_populates="emergencies")
