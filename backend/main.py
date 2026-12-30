
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

from pipeline import research_pipeline


# Initialize FastAPI
app = FastAPI(
    title="AI Research Agent API",
    description="Searches, scrapes, writes, and critiques research reports.",
    version="1.0.0"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request Schema
class ResearchRequest(BaseModel):
    topic: str = Field(
        ...,
        min_length=3,
        max_length=500,
        description="The topic to research."
    )


# Root Endpoint
@app.get("/")
async def root():
    return {
        "message": "AI Research Agent API is running.",
        "docs": "/docs"
    }


# Health Check Endpoint
@app.get("/api/health")
async def health():
    return {
        "status": "ok",
        "service": "AI Research Agent API"
    }


# Research Endpoint
@app.post("/api/research")
async def research(request: ResearchRequest):

    topic = request.topic.strip()

    if not topic:
        raise HTTPException(
            status_code=400,
            detail="Research topic cannot be empty."
        )

    try:
        # Execute synchronous research pipeline in a worker thread
        result = await run_in_threadpool(
            research_pipeline,
            topic
        )

        return {
            "success": True,
            "topic": topic,
            "search_results": result.get("search_results", ""),
            "scraped_content": result.get("scraped_content", ""),
            "report": result.get("report", ""),
            "feedback": result.get("feedback", "")
        }

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Research pipeline failed: {str(exc)}"
        ) from exc


# Run Application
if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )
