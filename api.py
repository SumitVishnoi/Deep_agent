import logging
import os
import re
from typing import Annotated
from urllib.parse import urlsplit

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.concurrency import run_in_threadpool
from dotenv import load_dotenv
from langchain_google_genai.chat_models import GoogleRateLimitError
from pydantic import BaseModel, Field, field_validator


load_dotenv()

logger = logging.getLogger(__name__)

cors_origins = [
    origin.strip().rstrip("/")
    for origin in os.getenv(
        "BACKEND_CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173",
    ).split(",")
    if origin.strip()
]

app = FastAPI(title="Scout Research API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class ResearchRequest(BaseModel):
    topic: Annotated[str, Field(min_length=1, max_length=240)]

    @field_validator("topic")
    @classmethod
    def strip_topic(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Enter a research topic.")
        return cleaned


class ResearchSource(BaseModel):
    title: str
    url: str
    snippet: str


class ResearchResponse(BaseModel):
    topic: str
    report: str
    feedback: str
    sources: list[ResearchSource]


def extract_sources(search_results: str) -> list[ResearchSource]:
    source_pattern = re.compile(
        r"Title:\s*(.*?)\s*\r?\nURL:\s*(https?://[^\s]+)\s*"
        r"\r?\nSnippet:\s*(.*?)(?=\r?\n----|\Z)",
        re.DOTALL,
    )
    sources = []
    for title, url, snippet in source_pattern.findall(search_results):
        parsed_url = urlsplit(url.rstrip(".,;"))
        if parsed_url.scheme not in {"http", "https"} or not parsed_url.netloc:
            continue
        sources.append(
            ResearchSource(
                title=title.strip(),
                url=parsed_url.geturl(),
                snippet=snippet.strip(),
            )
        )
    return sources


def missing_provider_keys() -> list[str]:
    missing = []
    if not (
        os.getenv("GEMINI_API_KEY", "").strip()
        or os.getenv("GEMINI_API_KEY", "").strip()
    ):
        missing.append("GOOGLE_API_KEY or GEMINI_API_KEY")
    if not os.getenv("TAVILY_API_KEY", "").strip():
        missing.append("TAVILY_API_KEY")
    return missing


@app.get("/api/health")
async def health_check() -> dict[str, str | bool]:
    return {
        "status": "ok",
        "service": "scout-research-api",
        "providers_configured": not missing_provider_keys(),
    }


@app.post("/api/research", response_model=ResearchResponse)
async def create_research(request: ResearchRequest) -> ResearchResponse:
    missing_keys = missing_provider_keys()
    if missing_keys:
        raise HTTPException(
            status_code=503,
            detail=(
                f"Research is not configured: add {', '.join(missing_keys)} "
                "to the root .env file and restart the API."
            ),
        )

    try:
        from pipeline import research_pipeline

        result = await run_in_threadpool(research_pipeline, request.topic)
        report = result.get("report")
        feedback = result.get("feedback")
        if not isinstance(report, str) or not report.strip():
            raise ValueError("Research pipeline returned an empty report.")
        if not isinstance(feedback, str):
            feedback = ""
        search_results = result.get("search_results", "")
        sources = extract_sources(search_results) if isinstance(search_results, str) else []
        return ResearchResponse(
            topic=request.topic,
            report=report,
            feedback=feedback,
            sources=sources,
        )
    except GoogleRateLimitError as error:
        logger.warning("Gemini rate limit or quota reached for research request.")
        raise HTTPException(
            status_code=429,
            detail=(
                "Gemini's rate limit or quota has been reached for the configured model. "
                "Check your Google AI Studio quota and billing, then retry after the quota "
                "resets or configure a model available to your plan with GEMINI_MODEL."
            ),
        ) from error
    except Exception as error:
        logger.exception("Research request failed.")
        raise HTTPException(
            status_code=502,
            detail="Research could not be completed. Check your API credentials and provider availability, then try again.",
        ) from error
