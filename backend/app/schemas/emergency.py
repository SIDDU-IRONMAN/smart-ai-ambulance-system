from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class EmergencyRequest(BaseModel):
    user_name: str = Field(..., example="John Doe")
    phone_number: str = Field(..., example="+1234567890")
    latitude: float = Field(..., example=12.9716)
    longitude: float = Field(..., example=77.5946)
    emergency_type: str = Field(..., description="Type of emergency (e.g., Accident, Heart Attack)")
    description: Optional[str] = None

class Ambulance(BaseModel):
    id: str
    plate_number: str
    current_latitude: float
    current_longitude: float
    status: str # available, busy, maintenance
    driver_name: str
    contact_number: str

class EmergencyResponse(BaseModel):
    request_id: str
    status: str
    assigned_ambulance: Optional[Ambulance]
    estimated_arrival_time: str # e.g., "5 mins"
    message: str
