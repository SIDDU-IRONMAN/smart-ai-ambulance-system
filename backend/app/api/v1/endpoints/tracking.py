from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.core.websocket_manager import manager
import asyncio
import random

router = APIRouter()

@router.websocket("/ws/tracking")
async def websocket_endpoint(websocket: WebSocket):
    """
    WebSocket endpoint for real-time ambulance tracking updates.
    """
    await manager.connect(websocket)
    try:
        while True:
            # Keep the connection alive and listen for any client messages
            data = await websocket.receive_text()
            # In a real app, clients might send their location or queries here
    except WebSocketDisconnect:
        manager.disconnect(websocket)

# Background task simulator for demonstration
async def simulate_ambulance_movement():
    """
    Background task that broadcasts dummy location updates every few seconds.
    """
    # Current locations of our 3 dummy ambulances
    ambulances = [
        {"id": "AMB-001", "lat": 12.9716, "lng": 77.5946},
        {"id": "AMB-002", "lat": 12.9352, "lng": 77.6245},
        {"id": "AMB-003", "lat": 12.9123, "lng": 77.6432},
    ]

    while True:
        await asyncio.sleep(3) # Update every 3 seconds
        
        for amb in ambulances:
            # Add a small random movement (approx 50-100 meters)
            amb["lat"] += (random.random() - 0.5) * 0.001
            amb["lng"] += (random.random() - 0.5) * 0.001
            
        # Broadcast the new positions to all connected web clients
        await manager.broadcast({
            "type": "LOCATION_UPDATE",
            "data": ambulances
        })
