from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from app.db.session import get_db
from app.db.models import Document
from app.services.document_service import process_upload
from app.schemas.document import DocumentResponse
import uuid

router = APIRouter()

@router.post("/upload", response_model=DocumentResponse)
async def upload(file: UploadFile = File(...), db: AsyncSession = Depends(get_db)):
    doc = await process_upload(file, db)
    return doc

@router.get("/", response_model=list[DocumentResponse])
async def list_documents(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Document).order_by(Document.created_at.desc()))
    return result.scalars().all()

@router.delete("/{doc_id}")
async def delete_document(doc_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    await db.execute(delete(Document).where(Document.id == doc_id))
    await db.commit()
    return {"ok": True}