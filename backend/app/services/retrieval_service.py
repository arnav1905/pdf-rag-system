
from app.services.embedding_service import generate_embedding
from app.database.vector_store import search_similar_chunks


def retrieve_relevant_chunks(
    question: str,
    document_id: str,
    top_k: int = 5
):

    # Generate question embedding
    query_embedding = generate_embedding(question)

    # Search ChromaDB
    results = search_similar_chunks(
        query_embedding=query_embedding,
        document_id=document_id,
        top_k=top_k
    )

    retrieved_chunks = []

    documents = results.get("documents", [[]])[0]
    metadatas = results.get("metadatas", [[]])[0]
    distances = results.get("distances", [[]])[0]

    for document, metadata, distance in zip(
        documents,
        metadatas,
        distances
    ):

        retrieved_chunks.append({
            "text": document,
            "page_number": metadata["page_number"],
            "similarity_score": 1 - distance
        })

    return retrieved_chunks
