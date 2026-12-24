
from uuid import uuid4

from fastapi import APIRouter, UploadFile, File, HTTPException

from app.core.security import validate_pdf
from app.services.pdf_service import extract_text_from_pdf
from app.services.chunking_service import split_text_into_chunks
from app.services.embedding_service import generate_embeddings
from app.database.vector_store import store_chunks


router = APIRouter()


@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    try:

        # Step 1: Validate PDF
        await validate_pdf(file)

        # Step 2: Read PDF content
        pdf_content = await file.read()

        # Step 3: Extract text
        extracted_pages = extract_text_from_pdf(pdf_content)

        # Step 4: Split text into chunks
        chunks = split_text_into_chunks(extracted_pages)

        if not chunks:
            raise HTTPException(
                status_code=400,
                detail="No readable text found in PDF."
            )

        # Step 5: Generate embeddings
        texts = [
            chunk["text"]
            for chunk in chunks
        ]

        embeddings = generate_embeddings(texts)

        # Step 6: Generate unique document ID
        document_id = str(uuid4())

        # Step 7: Store chunks in ChromaDB
        total_chunks = store_chunks(
            document_id=document_id,
            chunks=chunks,
            embeddings=embeddings
        )

        return {
            "message": "PDF processed successfully!",
            "document_id": document_id,
            "filename": file.filename,
            "total_pages": len(extracted_pages),
            "total_chunks": total_chunks,
            "status": "success"
        }

    except HTTPException:
        raise

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"PDF processing failed: {str(e)}"
        )
