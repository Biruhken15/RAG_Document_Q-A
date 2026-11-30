from typing import List, Dict, Any
from app.core.config import settings

def chunk_pages(pages: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    chunks = []
    idx = 0
    for page in pages:
        text = page["text"]
        start = 0
        while start < len(text):
            end = start + settings.CHUNK_SIZE
            chunk_text = text[start:end].strip()
            if chunk_text:
                chunks.append({
                    "content": chunk_text,
                    "chunk_index": idx,
                    "page_number": page.get("page_number"),
                })
                idx += 1
            start += settings.CHUNK_SIZE - settings.CHUNK_OVERLAP
    return chunks