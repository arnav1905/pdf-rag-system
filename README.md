# PDF AI Assistant – RAG-based Question Answering System

An AI-powered application that allows users to upload PDF documents and ask questions about their content using Retrieval-Augmented Generation (RAG).

Instead of relying only on the LLM's existing knowledge, the system retrieves relevant information from the uploaded PDF and uses it to generate context-aware answers.

## Features

- Upload and process PDF documents.
- Extract text from PDF files.
- Split extracted text into smaller chunks.
- Generate vector embeddings using Google's Gemini embedding model.
- Store and retrieve embeddings using ChromaDB.
- Ask natural-language questions about the uploaded PDF.
- Generate answers using Gemini.
- Display source references with page numbers.
- Interactive dark-themed user interface.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React

**Backend**
- Python
- FastAPI
- PyMuPDF

**AI and Vector Database**
- Google Gemini API
- ChromaDB
- Vector Embeddings

## How It Works

1. User uploads a PDF document.
2. Backend extracts text from the PDF.
3. Extracted text is divided into smaller chunks.
4. Gemini generates embeddings for the chunks.
5. Embeddings and document metadata are stored in ChromaDB.
6. User submits a question.
7. The question is converted into an embedding.
8. ChromaDB retrieves the most relevant chunks.
9. Retrieved context is passed to Gemini.
10. Gemini generates an answer based on the retrieved information.

## Project Structure

```text
rag/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── database/
│   │   ├── schemas/
│   │   └── services/
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── docs/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd rag
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` and configure your Gemini API key.

```env
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
CHROMA_PERSIST_DIRECTORY=./chroma_db
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend runs at `http://127.0.0.1:8000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example`.

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Environment Variables

| Variable | Purpose |
|---|---|
| GEMINI_API_KEY | Google Gemini API authentication |
| FRONTEND_URL | Frontend URL for CORS configuration |
| CHROMA_PERSIST_DIRECTORY | ChromaDB storage location |
| VITE_API_BASE_URL | Backend API URL used by frontend |

## Future Improvements

- Support multiple PDF documents in one conversation.
- Improve retrieval accuracy.
- Add conversation history.
- Support scanned PDFs using OCR.
- Deploy frontend and backend to cloud platforms.

## License

This project is developed for educational and academic purposes.
