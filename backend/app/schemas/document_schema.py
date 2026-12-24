
from pydantic import BaseModel
from typing import Optional


class DocumentResponse(BaseModel):
    document_id: str
    filename: str
    file_size: int
    total_pages: Optional[int] = None
    status: str
    message: str
