# Nyaya Sarathi

Nyaya Sarathi is a legal-aid preparation assistant built with a Python FastAPI backend and a Next.js (App Router) frontend. It helps citizens organize their story, upload supporting documents, surface discrepancies or missing information, and prepare a structured dossier before approaching legal-aid services or labour forums.

> **Important Disclaimer:**
> - **Not legal advice:** Nyaya Sarathi is a preparation and organization tool only. It does not provide legal advice, determine eligibility, or predict case outcomes.
> - **Not an official application:** Submitting or exporting a package in this tool does not file an official legal-aid application or court claim.
> - **Synthetic demo data only:** Built-in examples, personas (e.g., Arun's unpaid-wages scenario), mock lawyers, and demo scripts use **synthetic sample data only**.

## Prerequisites

- **Node.js** v18+ and `npm`
- **Python** 3.10+
- Optional: a Google Gemini API key (`GEMINI_API_KEY`) if you want live LLM extraction instead of the built-in mock fallback

## Folder Map

```text
.
├── backend/              # FastAPI API, SQLAlchemy models, Alembic migrations, pytest suite
├── nyaya-saarathi-app/   # Next.js 16 + React 19 + Tailwind CSS v4 frontend & Vitest tests
├── docs/                 # Architecture, system design, build guide, and scope documentation
└── scripts/              # Synthetic end-to-end backend demo runner (run_demo.py)
```

## Setup

### 1. Backend Setup (`backend/`)

```bash
cd backend
python -m venv venv

# Activate virtual environment:
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# macOS / Linux:
source venv/bin/activate

pip install -r requirements.txt
```

Create your local environment file from the example template:

```bash
# Windows (PowerShell): Copy-Item .env.example .env
# macOS / Linux:        cp .env.example .env
```

Edit `backend/.env` as needed:
- `DATABASE_URL=sqlite:///./nyaya_saarathi.db` (default local SQLite)
- `GEMINI_API_KEY=` (leave blank or as placeholder to run in offline mock mode)

Apply database migrations (optional, as the app also creates tables on startup):

```bash
alembic upgrade head
```

### 2. Frontend Setup (`nyaya-saarathi-app/`)

```bash
cd nyaya-saarathi-app
npm install --legacy-peer-deps
```

Create your local frontend environment file from the example template:

```bash
# Windows (PowerShell): Copy-Item .env.example .env.local
# macOS / Linux:        cp .env.example .env.local
```

Key variables in `nyaya-saarathi-app/.env.local`:
- `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000`
- `NEXT_PUBLIC_DEMO_MODE=true` (`true` uses synthetic demo data without requiring the backend; set to `false` for live API mode)

## Running the App

Start both servers in separate terminals:

**Terminal 1 — Backend (http://localhost:8000):**
```bash
cd backend
# Activate venv first, then:
uvicorn app.main:app --reload --port 8000
```

**Terminal 2 — Frontend (http://localhost:3000):**
```bash
cd nyaya-saarathi-app
npm run dev
```

Open http://localhost:3000 in your browser.

### Optional Synthetic Backend Demo Script

With the backend running on port `8000`, you can exercise the API flow using synthetic data:

```bash
python scripts/run_demo.py
```

## Running Tests & Production Build

**Backend tests (`pytest`):**
```bash
cd backend
# With venv activated:
python -m pytest
```

**Frontend tests (`vitest`) and build (`next build`):**
```bash
cd nyaya-saarathi-app
npm test
npm run build
```
