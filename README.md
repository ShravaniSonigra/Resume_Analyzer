# AI Resume Analyzer

AI-powered Resume Analyzer that evaluates resumes using Google Gemini AI and provides ATS score, strengths, weaknesses, and improvement suggestions.

## Features

- JWT Authentication (login/register)
- Resume upload (PDF/TXT) with text extraction
- Gemini AI analysis (ATS score, strengths, weaknesses, skill match)
- Resume history per user
- Secure API key handling via environment variables

## Tech Stack

- Frontend: React (Vite + TypeScript), Tailwind CSS
- Backend: Node.js, Express, MongoDB, JWT, Multer, pdfjs-dist
- AI: Google Gemini 2.5 Flash (official SDK)

## App Flow

1. Users land on `/login` first.
2. After login/register, they are routed to the main analyzer page.
3. Logout clears the token and returns to `/login`.

## Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

Create `backend/.env`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_api_key
JWT_SECRET=your_secret_key
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Create `client/.env`:

```
VITE_API_URL=http://localhost:5000
```

## URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Login page: http://localhost:5173/login
