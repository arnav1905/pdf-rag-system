
from app.services.retrieval_service import retrieve_relevant_chunks
from app.services.llm_service import generate_answer


def process_question(
    question: str,
    document_id: str
):

    # Step 1: Retrieve relevant chunks
    retrieved_chunks = retrieve_relevant_chunks(
        question=question,
        document_id=document_id,
        top_k=5
    )

    # Check whether relevant content exists
    if not retrieved_chunks:
        return {
            "answer": "I could not find relevant information in the uploaded PDF.",
            "sources": []
        }

    # Step 2: Combine retrieved text into context
    context = "\n\n".join(
        chunk["text"]
        for chunk in retrieved_chunks
    )

    # Step 3: Generate answer using Gemini
    answer = generate_answer(
        question=question,
        context=context
    )

    # Step 4: Prepare source references
    sources = [
        {
            "page_number": chunk["page_number"],
            "content": chunk["text"]
        }
        for chunk in retrieved_chunks
    ]

    return {
        "answer": answer,
        "sources": sources
    }
