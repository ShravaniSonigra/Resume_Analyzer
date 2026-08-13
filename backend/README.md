# AI Resume Analyzer Backend

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` based on `.env.example`.
3. Start the server:
   ```bash
   npm run dev
   ```

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/resumes/analyze` (JWT + `resume` file)
- `GET /api/resumes/history` (JWT)
