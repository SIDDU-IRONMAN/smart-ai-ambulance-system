from fastapi import WebSocket
from typing import List, Dict
import json

class ConnectionManager:
    """
    Manages active WebSocket connections for real-time tracking.
    """
    def __init__(self):
        # Store active connections: { "client_id": WebSocket }
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        print(f"New client connected. Total: {len(self.active_connections)}")

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)
        print(f"Client disconnected. Total: {len(self.active_connections)}")

    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)

    async def broadcast(self, message: dict):
        """
        Send a message to all connected clients (e.g., location updates).
        """
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception as e:
                # Handle broken connections gracefully during broadcast
                print(f"Error broadcasting to a client: {e}")

manager = ConnectionManager()
