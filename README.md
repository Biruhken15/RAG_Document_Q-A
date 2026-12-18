# AI-Powered Document Q&A System

An AI-powered web application that allows users to upload documents and ask questions using natural language.
Built with Retrieval-Augmented Generation (RAG), the system retrieves relevant document content to generate accurate, context-aware answers.

## Features

- Upload PDF, DOCX, and TXT documents
- AI-powered document question answering
- Semantic search using vector embeddings
- Multiple document support
- Conversation history
- Source references for generated answers

## Tech Stack

**Frontend**
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Axios

**Backend**
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL with pgvector
- OpenAI / Anthropic APIs
- RAG and Vector Embeddings

## Getting Started

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
