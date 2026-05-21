# Berkshire Hathaway Intelligence RAG

A RAG-based AI application built using Ollama, ChromaDB, Node.js, TypeScript, and React.

The application ingests Berkshire Hathaway shareholder letters, creates embeddings, stores vectors, retrieves relevant document chunks, and generates AI answers with citations.

---

# Features

- PDF ingestion
- Text chunking
- Embedding generation
- Vector similarity search
- RAG question answering
- Streaming responses
- Source citations
- Chat interface

---

# Tech Stack

- Ollama (llama3)
- mxbai-embed-large
- ChromaDB
- Node.js + Express
- React
- TypeScript

---

# Run Project

## Backend

```bash
npm install
npx ts-node src/ingest/ingest.ts
npx ts-node server.ts


## Frontend

cd frontend
npm install
npm start

Install dependancies
npm install

PDF's
/data


Run Files 
npx ts-node src/ingest/ingest.ts
npx ts-node server.ts  -- for backend
cd frontend
npm start    ---- for frontend


Start ollama
ollama serve


Install chromaDB

npm install chromadb