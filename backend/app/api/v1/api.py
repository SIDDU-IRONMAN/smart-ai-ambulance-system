from fastapi import APIRouter
from app.api.v1.endpoints import health, emergency, tracking

api_router = APIRouter()

api_router.include_router(health.router, prefix="/health", tags=["Health"])
api_router.include_router(emergency.router, prefix="", tags=["Emergency"])
api_router.include_router(tracking.router, prefix="/tracking", tags=["Tracking"])
