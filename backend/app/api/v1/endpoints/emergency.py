from fastapi import APIRouter, HTTPException, status
from app.schemas.emergency import EmergencyRequest, EmergencyResponse, Ambulance
from app.services import ambulance_service, notification_service
import uuid
from typing import List

router = APIRouter()

@router.post("/emergency", response_model=EmergencyResponse, status_code=status.HTTP_201_CREATED)
async def report_emergency(request: EmergencyRequest):
    """
    Endpoint to report an emergency and trigger ambulance dispatch logic.
    """
    try:
        # 1. Search for nearest available ambulance
        nearest = ambulance_service.find_nearest_ambulance(request.latitude, request.longitude)
        
        if not nearest:
            return EmergencyResponse(
                request_id=str(uuid.uuid4()),
                status="pending",
                assigned_ambulance=None,
                estimated_arrival_time="N/A",
                message="No ambulances available at the moment. Your request is in queue."
            )

        # 2. Trigger Push Notification to assigned ambulance (Mocked for now)
        # In a real app, you'd fetch the driver's FCM token from the database
        mock_driver_token = "mock-fcm-token-123"
        await notification_service.send_push_notification(
            token=mock_driver_token,
            title="NEW EMERGENCY ASSIGNED",
            body=f"Type: {request.emergency_type}. Proceed to {request.latitude}, {request.longitude}",
            data={"request_id": str(uuid.uuid4()), "type": "DISPATCH"}
        )

        return EmergencyResponse(
            request_id=str(uuid.uuid4()),
            status="dispatched",
            assigned_ambulance=nearest,
            estimated_arrival_time="8 mins",
            message=f"Ambulance {nearest.id} has been dispatched to your location."
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while processing the emergency: {str(e)}"
        )

@router.get("/ambulances", response_model=List[Ambulance])
async def list_ambulances():
    """
    Get the current status and location of all ambulances in the fleet.
    """
    return ambulance_service.get_all_ambulances()
