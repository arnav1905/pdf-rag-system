
from fastapi import APIRouter

from app.api import upload, chat


api_router = APIRouter()

api_router.include_router(
    upload.router,
    prefix="/api",
    tags=["PDF Upload"]
)

api_router.include_router(
    chat.router,
    prefix="/api",
    tags=["Chat"]
)
