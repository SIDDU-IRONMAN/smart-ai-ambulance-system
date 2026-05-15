# Smart AI Ambulance System Documentation

## Project Structure

```text
/
├── frontend/           # React + Vite + Tailwind (User & Ambulance Interface)
├── backend/            # FastAPI (Business Logic & API)
├── ai-engine/          # Python Module (Route Optimization & ML)
├── docker/             # Dockerfiles for containerization
├── docs/               # Technical Documentation
└── docker-compose.yml  # Multi-container orchestration
```
## Docker Deployment (Production)

This project is fully dockerized with a production-ready setup including an Nginx reverse proxy.

### 1. Prerequisites
- Install **Docker** and **Docker Compose**.
- Obtain API keys for Google Maps and OpenAI.

### 2. Environment Setup
Create a `.env` file in the root directory:
```bash
cp env.example .env
```
Edit the `.env` file with your actual API keys and database credentials.

### 3. Build and Run
Execute the following command to build all images and start the containers:
```bash
docker-compose up --build
```

### 4. Accessing the Services
- **Full Stack (via Nginx)**: [http://localhost](http://localhost)
- **FastAPI Documentation**: [http://localhost/api/v1/docs](http://localhost/api/v1/docs)
- **AI Engine Docs**: [http://localhost/voice-emergency/docs](http://localhost/voice-emergency/docs)

## Project Structure
... (rest of the structure)

- WebSocket integration for live ambulance tracking.
- AI-powered traffic prediction.
- Integration with hospital emergency systems.
