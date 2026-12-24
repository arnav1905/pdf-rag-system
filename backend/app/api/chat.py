
from fastapi import APIRouter, HTTPException

from app.schemas.chat_schema import ChatRequest
from app.services.rag_service import process_question


router = APIRouter()


@router.post("/chat")
async def chat_with_pdf(request: ChatRequest):

    # Validate question
    if not request.question.strip():
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    try:

        # Process question through RAG pipeline
        result = process_question(
            question=request.question,
            document_id=request.document_id
        )

        return {
            "question": request.question,
            "document_id": request.document_id,
            "answer": result["answer"],
            "sources": result["sources"]
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Failed to process question: {str(e)}"
        )
