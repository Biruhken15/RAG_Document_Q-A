from pypdf import PdfReader
from docx import Document as DocxDocument
from pathlib import Path
from typing import List, Dict, Any

def load_document(file_path: Path, content_type: str) -> List[Dict[str, Any]]:
    """Returns list of {text, page_number} dicts."""
    ext = file_path.suffix.lower()
    pages = []
    
    if ext == ".pdf":
        reader = PdfReader(str(file_path))
        for i, page in enumerate(reader.pages, start=1):
            text = page.extract_text() or ""
            if text.strip():
                pages.append({"text": text, "page_number": i})
    
    elif ext == ".docx":
        doc = DocxDocument(str(file_path))
        text = "\n".join([p.text for p in doc.paragraphs])
        if text.strip():
            pages.append({"text": text, "page_number": None})
    
    elif ext == ".txt":
        text = file_path.read_text(encoding="utf-8", errors="ignore")
        if text.strip():
            pages.append({"text": text, "page_number": None})
    
    else:
        raise ValueError(f"Unsupported extension: {ext}")
    
    return pages