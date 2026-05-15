import math
from typing import List, Optional
from app.schemas.emergency import Ambulance

# Dummy data simulating ambulances in the field
AMBULANCES_DB = [
    Ambulance(
        id="AMB-001", plate_number="KA-01-EA-1234", 
        current_latitude=12.9716, current_longitude=77.5946, 
        status="available", driver_name="Suresh Kumar", contact_number="+91 9876543210"
    ),
    Ambulance(
        id="AMB-002", plate_number="KA-01-EA-5678", 
        current_latitude=12.9352, current_longitude=77.6245, 
        status="available", driver_name="Ramesh Singh", contact_number="+91 9876543211"
    ),
    Ambulance(
        id="AMB-003", plate_number="KA-01-EA-9012", 
        current_latitude=12.9123, current_longitude=77.6432, 
        status="busy", driver_name="Anil Verma", contact_number="+91 9876543212"
    ),
]

def calculate_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """
    Calculate the great circle distance between two points 
    on the earth (specified in decimal degrees)
    """
    # Simple Euclidean for demonstration, can be replaced with Haversine
    return math.sqrt((lat1 - lat2)**2 + (lon1 - lon2)**2)

def find_nearest_ambulance(lat: float, lon: float) -> Optional[Ambulance]:
    """
    Find the closest available ambulance to a given coordinate.
    """
    available_ambulances = [a for a in AMBULANCES_DB if a.status == "available"]
    if not available_ambulances:
        return None
    
    return min(available_ambulances, key=lambda a: calculate_distance(lat, lon, a.current_latitude, a.current_longitude))

def get_all_ambulances() -> List[Ambulance]:
    return AMBULANCES_DB
