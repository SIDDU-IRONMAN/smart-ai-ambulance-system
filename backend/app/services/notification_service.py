import firebase_admin
from firebase_admin import credentials, messaging
import os
import json
from typing import List, Optional

# Load service account from environment or file
# In production, you would place your service-account.json in the backend folder
SERVICE_ACCOUNT_PATH = os.getenv("FIREBASE_SERVICE_ACCOUNT", "service-account.json")

if os.path.exists(SERVICE_ACCOUNT_PATH):
    cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
    firebase_admin.initialize_app(cred)
else:
    print("WARNING: Firebase service account not found. Push notifications will be mocked.")

async def send_push_notification(token: str, title: str, body: str, data: Optional[dict] = None):
    """
    Sends a push notification to a specific device token.
    """
    if not firebase_admin._apps:
        print(f"MOCK NOTIFICATION to {token}: {title} - {body}")
        return

    message = messaging.Message(
        notification=messaging.Notification(
            title=title,
            body=body,
        ),
        data=data or {},
        token=token,
    )

    try:
        response = messaging.send(message)
        print(f"Successfully sent message: {response}")
        return response
    except Exception as e:
        print(f"Error sending firebase message: {e}")
        return None

async def broadcast_emergency(tokens: List[str], title: str, body: str, data: Optional[dict] = None):
    """
    Broadcasts an emergency alert to multiple tokens (e.g., all ambulance drivers).
    """
    if not firebase_admin._apps:
        print(f"MOCK BROADCAST to {len(tokens)} devices: {title}")
        return

    message = messaging.MulticastMessage(
        notification=messaging.Notification(
            title=title,
            body=body,
        ),
        data=data or {},
        tokens=tokens,
    )

    try:
        response = messaging.send_multicast(message)
        print(f"Broadcast result: {response.success_count} success, {response.failure_count} failure")
        return response
    except Exception as e:
        print(f"Error broadcasting firebase message: {e}")
        return None
