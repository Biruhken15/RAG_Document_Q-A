from sqlalchemy.ext.asyncio import AsyncSession
from openai import AsyncOpenAI
from app.core.config import settings
from app.rag.embedder import embed_texts
from app.rag.vector_store import similarity_search
from app.db.models import ChatMessage
from typing import List, Dict, Any

client = AsyncOpenAI(
    api_key=settings.OPENAI_API_KEY,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/",
)

SYSTEM_PROMPT = """You are a document Q&A assistant. Answer ONLY using the provided context.
If the context does not contain the answer, say: "I cannot find this information in the uploaded documents."
Never use external knowledge. Cite page numbers when available."""

async def answer_question(db: AsyncSession, session_id: str, question: str) -> Dict[str, Any]:
    # 1. Embed query
    q_emb = (await embed_texts([question]))[0]
    
    # 2. Retrieve
    sources = await similarity_search(db, q_emb)
    
    # 3. Filter by threshold
    relevant = [s for s in sources if s["similarity"] >= settings.SIMILARITY_THRESHOLD]
    
    if not relevant:
        answer = "I cannot find relevant information in the uploaded documents to answer this question."
        sources_out = []
    else:
        context = "\n\n---\n\n".join([
            f"[Source: {s['filename']}, Page {s['page_number']}]\n{s['content']}"
            for s in relevant
        ])
        response = await client.chat.completions.create(
            model=settings.LLM_MODEL,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": f"Context:\n{context}\n\nQuestion: {question}"},
            ],
            temperature=0.1,
        )
        answer = response.choices[0].message.content
        sources_out = relevant
    
    # 4. Persist messages
    db.add(ChatMessage(session_id=session_id, role="user", content=question))
    db.add(ChatMessage(session_id=session_id, role="assistant", content=answer, sources=sources_out))
    await db.commit()
    
    return {"answer": answer, "sources": sources_out}