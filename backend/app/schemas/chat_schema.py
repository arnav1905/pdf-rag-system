
from pydantic import BaseModel
from typing import List, Optional


class ChatRequest(BaseModel):
    question: str
    document_id: str


class SourceReference(BaseModel):
    page_number: int
    content: str


class ChatResponse(BaseModel):
    question: str
    answer: str
    document_id: str
    sources: List[SourceReference] = []
