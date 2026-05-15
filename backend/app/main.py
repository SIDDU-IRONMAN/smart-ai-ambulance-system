from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.api import api_router

from app.db.session import engine, Base
from app.models import all_models

from app.api.v1.endpoints.tracking import simulate_ambulance_movement
import asyncio

# Create tables on startup
all_models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Smart AI Ambulance System API",
    description="Backend API for the Smart AI Ambulance System",
    version="1.0.0"
)

@app.on_event("startup")
async def startup_event():
    # Start the simulation as a background task
    asyncio.create_task(simulate_ambulance_movement())

# Configure CORS
# In production, you should replace ["*"] with the specific origins of your frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)

@app.get("/health", tags=["Health"])
async def health_check():
    """
    Health check endpoint to verify the API is running.
    """
    return {"status": "healthy", "service": "backend-api"}

app.include_router(api_router, prefix="/api/v1")
