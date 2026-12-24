
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.routes import api_router


app = FastAPI(
    title="PDF RAG System",
    description="AI-powered PDF Question Answering System using RAG",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.FRONTEND_URL,
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routes
app.include_router(api_router)


@app.get("/")
async def root():
    return {
        "message": "PDF RAG System API is running successfully!"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy"
    }
