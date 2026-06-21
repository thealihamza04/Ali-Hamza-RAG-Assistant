# RAG Chatbot — Backend

FastAPI backend implementing a **Retrieval-Augmented Generation (RAG)** pipeline
following the `RAG_LangChain_Tutorial` exactly.

## Architecture

```
knowledge_base/          ← drop .txt, .md, or .pdf files here
│
└─► TextLoader / PyPDFLoader   (langchain-community)
        │
        ▼
    RecursiveCharacterTextSplitter   chunk_size=500, overlap=100
        │
        ▼
    OpenAIEmbeddings   (text-embedding-3-small)
        │
        ▼
    FAISS vector store   (persisted to backend/vectorstore/)
        │
        ▼
    Retriever   k=6 nearest chunks
        │
        ▼
    ChatOpenAI   (gpt-4o-mini, temperature=0)
        │
        ▼
    create_stuff_documents_chain + create_retrieval_chain
        │
        ▼
    POST /chat  →  { "answer": "...", "sources": [...] }
```

## Quick start

### 1 — Install dependencies

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

### 2 — Configure environment

```bash
cp .env.example .env
# Edit .env and set OPENAI_API_KEY=sk-...
```

### 3 — Add documents

Drop `.txt`, `.md`, or `.pdf` files into `knowledge_base/` at the project root.

### 4 — Start the server

```bash
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The first start **automatically indexes** every document in `knowledge_base/`
and saves the FAISS index to `backend/vectorstore/`.
Subsequent restarts load the index from disk — no re-embedding needed.

---

## REST Endpoints

### `POST /chat`

Send a user message, receive a grounded answer.

**Request**
```json
{ "message": "What is the candidate's current role?" }
```

**Response**
```json
{
  "answer": "According to the documents, the candidate is currently …",
  "sources": [
    { "source": "resume.pdf", "page": 0 }
  ]
}
```

---

### `POST /ingest`

Re-index the `knowledge_base/` directory (call after adding/removing documents).

**Response**
```json
{ "status": "ok", "documents_loaded": 3, "chunks_indexed": 47 }
```

---

### `GET /health`

Liveness + readiness probe.

```json
{
  "status": "ok",
  "knowledge_base_dir": "/path/to/knowledge_base",
  "vectorstore_dir": "/path/to/backend/vectorstore",
  "vectorstore_ready": true
}
```

---

## Configuration (`.env`)

| Variable | Default | Description |
|---|---|---|
| `OPENAI_API_KEY` | *(required)* | OpenAI API key |
| `OPENAI_LLM_MODEL` | `gpt-4o-mini` | Chat model for answer generation |
| `OPENAI_EMBEDDING_MODEL` | `text-embedding-3-small` | Embedding model for indexing |
| `CHUNK_SIZE` | `500` | Characters per chunk |
| `CHUNK_OVERLAP` | `100` | Overlap between chunks |
| `RETRIEVER_K` | `6` | Chunks retrieved per query |
| `SYSTEM_PROMPT` | *(see `.env.example`)* | Override the LLM system instruction |
| `HOST` | `0.0.0.0` | Bind host |
| `PORT` | `8000` | Bind port |

## Interactive docs

Once the server is running, open:
- Swagger UI: http://localhost:8000/docs
- ReDoc:       http://localhost:8000/redoc
