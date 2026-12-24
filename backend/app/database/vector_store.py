
import chromadb

from app.core.config import settings


# Initialize persistent ChromaDB client
client = chromadb.PersistentClient(
    path=settings.CHROMA_PERSIST_DIRECTORY
)


# Create or access PDF collection
collection = client.get_or_create_collection(
    name="pdf_documents",
    metadata={"hnsw:space": "cosine"}
)


def store_chunks(
    document_id: str,
    chunks: list,
    embeddings: list
):

    ids = [
        f"{document_id}_{i}"
        for i in range(len(chunks))
    ]

    documents = [
        chunk["text"]
        for chunk in chunks
    ]

    metadatas = [
        {
            "document_id": document_id,
            "page_number": chunk["page_number"]
        }
        for chunk in chunks
    ]

    collection.add(
        ids=ids,
        documents=documents,
        embeddings=embeddings,
        metadatas=metadatas
    )

    return len(chunks)


def search_similar_chunks(
    query_embedding: list,
    document_id: str,
    top_k: int = 5
):

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=top_k,
        where={"document_id": document_id}
    )

    return results
