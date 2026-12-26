# Scout research workspace

Scout is a React dashboard backed by a FastAPI service that runs the Python research pipeline. The UI keeps sample previews available locally and sends new research requests to the configured AI and search providers.

## Requirements

- Python 3.10 or later
- Node.js 20.19+ or 22.12+
- Google Generative AI and Tavily API keys

## Configure the backend

From the repository root, create and activate a virtual environment, install dependencies, and create your local environment file:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Add your own provider keys to `.env`. `GEMINI_MODEL` can be set to a model available to your Google AI project. Never commit that file. CORS is restricted to the local Vite development and preview origins by default. 
Start the API from the repository root:

```powershell
python -m uvicorn api:app --reload --host 127.0.0.1 --port 8001
```

The health endpoint is `http://127.0.0.1:8001/api/health`; interactive API documentation is available at `http://127.0.0.1:8001/docs`.

## Start the frontend

In another terminal:

```powershell
Set-Location frontend
npm install
npm run dev
```

Run frontend checks from `frontend`:

```powershell
npm run lint
npm run build
```

## Architecture

- `frontend/src/state`: pure reducer and state initialization
- `frontend/src/hooks`: React state and workflow orchestration
- `frontend/src/services`: API requests and browser-local preview persistence
- `frontend/src/ui`: presentation components
- `api.py`: FastAPI health and research endpoints, validation, source response, and CORS
- `pipeline.py`: search, scrape, report, and review orchestration

The research endpoint returns a source-backed report when provider credentials are configured. Seeded and locally generated sample previews are explicitly marked as samples; they are not research results.
