# Firebase Cloud Messaging Setup Instructions

To enable real-time push notifications in this project, follow these steps:

## 1. Firebase Project Setup
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Create a new project named "Smart AI Ambulance".
3. In Project Settings, add a **Web App** and copy the `firebaseConfig` object.
4. Update `frontend/src/utils/firebase.ts` with your config values.

## 2. Frontend (Client) Setup
1. Go to **Project Settings > Cloud Messaging**.
2. Generate a new **Web Push certificates (VAPID Key)**.
3. Update `frontend/src/utils/firebase.ts` with your VAPID Key.

## 3. Backend (Server) Setup
1. Go to **Project Settings > Service accounts**.
2. Click **Generate new private key** for Node.js (this works for Python too).
3. Download the JSON file, rename it to `service-account.json`.
4. Place it in the `backend/` directory.

## 4. How it works
- **Permission**: The frontend will automatically ask for permission on mount.
- **Trigger**: When an emergency is reported via `POST /emergency`, the backend triggers a notification via FCM.
- **Alert**: If the app is open (foreground), a red pulsing notification box will appear on the top right, accompanied by an emergency sound alert.
