from dotenv import load_dotenv
from langchain.tools import tool
from tavily import TavilyClient
import requests
import os
from bs4 import BeautifulSoup

load_dotenv()

#tavily search tool
@tool
def web_search(query: str = "", url: str = "") -> str:
    """
    Search the web using a natural-language query.
    Pass the search phrase in query, never pass a URL.
    """
    if url and not query:
        return (
            "Incorrect tool usage: You passed a URL to web_search. "
            "Use a natural-language search phrase in the query parameter instead."
        )

    if not query.strip():
        return "Please provide a search query."

    api_key = os.getenv("TAVILY_API_KEY")

    if not api_key:
        raise RuntimeError("TAVILY_API_KEY is not configured.")

    tavily = TavilyClient(api_key=api_key)
    results = tavily.search(query=query, max_results=5)

    output = []

    for result in results.get("results", []):
        output.append(
            f"Title: {result.get('title', '')}\n"
            f"URL: {result.get('url', '')}\n"
            f"Snippet: {result.get('content', '')[:300]}\n"
        )

    return "\n----\n".join(output)



#beautifulSoup tool
@tool
def scrape_url(url: str) -> str:
    """Scrape and return clean text content from a given URL for deeper reading."""
    try:
        resp = requests.get(url, timeout=8, headers={"User-Agent": "Mozilla/5.0"})
        soup = BeautifulSoup(resp.text, "html.parser")
        for tag in soup(["script", "style", "nav", "footer"]):
            tag.decompose()
        return soup.get_text(separator=" ", strip=True)[:3000]
    except Exception as e:
        return f"Could not scrape URL: {str(e)}"