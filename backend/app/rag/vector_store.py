from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.db.models import Chunk
from app.core.config import settings
from typing import List, Dict, Any
import uuid

async def insert_chunks(db: AsyncSession, document_id: uuid.UUID, chunks: List[Dict[str, Any]], embeddings: List[List[float]]):
    for chunk, emb in zip(chunks, embeddings):
        db.add(Chunk(
            document_id=document_id,
            content=chunk["content"],
            chunk_index=chunk["chunk_index"],
            page_number=chunk["page_number"],
            embedding=emb,
        ))
    await db.commit()

async def similarity_search(db: AsyncSession, query_embedding: List[float], top_k: int = None) -> List[Dict[str, Any]]:
    top_k = top_k or settings.TOP_K
    # pgvector cosine distance (<=>)
    stmt = text("""
        SELECT c.content, c.page_number, d.filename,
               1 - (c.embedding <=> CAST(:emb AS vector)) AS similarity
        FROM chunks c
        JOIN documents d ON d.id = c.document_id
        WHERE d.status = 'ready'
        ORDER BY c.embedding <=> CAST(:emb AS vector)
        LIMIT :k
    """)
    result = await db.execute(stmt, {"emb": str(query_embedding), "k": top_k})
    rows = result.fetchall()
    return [
        {
            "content": row[0],
            "page_number": row[1],
            "filename": row[2],
            "similarity": float(row[3]),
        }
        for row in rows
    ]