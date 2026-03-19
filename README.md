# Spam Email Detection

Spam Email Detection is a full-stack application for classifying email content as spam or safe. It combines a React frontend with a FastAPI backend, JWT-based authentication, MongoDB persistence, and a bundled BERT classification model for inference.

## Features

- User registration and login
- Protected dashboard for spam analysis
- BERT-powered email classification
- Confidence score returned with each prediction
- Detection history stored per user
- History filtering, search, and deletion

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- Axios
- Framer Motion
- Recharts

### Backend

- FastAPI
- MongoDB with PyMongo
- JWT authentication
- Hugging Face Transformers
- PyTorch

## Project Structure

```text
.
├── backend/
│   ├── database/
│   ├── ml/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── main.py
│   └── requirements.txt
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
├── package.json
└── vite.config.ts
```

## Prerequisites

- Node.js 18+
- npm
- Python 3.10+
- MongoDB running locally or a reachable MongoDB connection string

## Environment Variables

The backend reads:

- `MONGO_URL`: MongoDB connection string

Example:

```bash
MONGO_URL=mongodb://localhost:27017
```

The frontend currently uses `http://localhost:8000/api` directly in `src/services/api.ts`, so no frontend environment variable is required for local development.

## Local Setup

### 1. Install frontend dependencies

```bash
npm install
```

### 2. Create and activate a Python virtual environment

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install backend dependencies

```bash
pip install -r backend/requirements.txt
```

### 4. Start MongoDB

Make sure MongoDB is running and reachable through `MONGO_URL`.

### 5. Run the backend

From the `backend` directory:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 6. Run the frontend

From the project root:

```bash
npm run dev
```

Frontend: `http://localhost:3000`

Backend API: `http://localhost:8000`

## API Overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Spam Detection

- `POST /api/spam/detect-spam`

Request body:

```json
{
  "email_text": "Congratulations, you have won a free gift card."
}
```

### History

- `GET /api/user/history`
- `DELETE /api/user/history/{record_id}`

Authenticated endpoints expect a bearer token. The frontend stores the token in cookies after login.

## Model Notes

- The project includes a local model bundle in `backend/ml/spam_model`.
- Prediction happens in `backend/ml/predict.py`.
- If the local model is unavailable, the backend falls back to a base BERT model for demonstration.

## Scripts

Frontend scripts from `package.json`:

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run lint`

## Known Limitations

- CORS is currently open to all origins in development.
- The JWT secret is hardcoded in the current backend implementation and should be moved to environment variables before production use.
- The frontend API base URL is hardcoded for local development.

## Repository

Remote origin:

```text
git@github.com:gauravrajput4/spame-email-detection.git
```
