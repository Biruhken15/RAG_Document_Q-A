from pydantic import BaseModel
from typing import List, Optional

class ChatRequest(BaseModel):
    session_id: str
    question: str

class SourceItem(BaseModel):
    content: str
    page_number: Optional[int] = None
    filename: str
    similarity: float

class ChatResponse(BaseModel):
    answer: str
    sources: List[SourceItem]