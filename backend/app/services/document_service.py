from fastapi import UploadFile, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from pathlib import Path
import uuid, shutil, tempfile
from app.core.config import settings
from app.db.models import Document
from app.rag.loader import load_document
from app.rag.chunker import chunk_pages
from app.rag.embedder import embed_texts
from app.rag.vector_store import insert_chunks

UPLOAD_DIR = Path(tempfile.gettempdir()) / "rag_uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

async def process_upload(file: UploadFile, db: AsyncSession) -> Document:
    ext = Path(file.filename).suffix.lower()
    if ext not in settings.ALLOWED_EXTENSIONS:
        raise HTTPException(400, f"Unsupported file type: {ext}")
    
    contents = await file.read()
    if len(contents) > settings.MAX_FILE_SIZE_MB * 1024 * 1024:
        raise HTTPException(400, "File too large")
    
    doc_id = uuid.uuid4()
    temp_path = UPLOAD_DIR / f"{doc_id}{ext}"
    temp_path.write_bytes(contents)
    
    doc = Document(
        id=doc_id,
        filename=file.filename,
        content_type=file.content_type,
        size_bytes=len(contents),
        status="processing",
    )
    db.add(doc)
    await db.commit()
    
    try:
        pages = load_document(temp_path, file.content_type or "")
        chunks = chunk_pages(pages)
        if not chunks:
            raise ValueError("No extractable text found")
        texts = [c["content"] for c in chunks]
        embeddings = await embed_texts(texts)
        await insert_chunks(db, doc_id, chunks, embeddings)
        doc.status = "ready"
        await db.commit()
    except Exception as e:
        doc.status = "failed"
        await db.commit()
        raise HTTPException(500, f"Processing failed: {str(e)}")
    finally:
        temp_path.unlink(missing_ok=True)
    
    return doc