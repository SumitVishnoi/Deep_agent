from agents import build_search_agent, build_scrape_agent, writer_chain, critic_chain


def research_pipeline(topic: str) -> dict:
    state = {}

    search_agent = build_search_agent()
    search_result = search_agent.invoke({
        "messages": [("user", f"Find recent, reliable and detailed information about: {topic}")]
    })

    search_messages = search_result.get("messages", [])
    tool_results = [
        message.content
        for message in search_messages
        if getattr(message, "type", None) == "tool"
        and isinstance(getattr(message, "content", None), str)
    ]
    final_search = search_messages[-1].content if search_messages else ""
    if not isinstance(final_search, str):
        final_search = str(final_search)
    state["search_results"] = "\n\n".join([*tool_results, final_search]).strip()

    reader_agent = build_scrape_agent()
    reader_result = reader_agent.invoke({
        "messages": [("user",
            f"Based on the following search results about '{topic}', "
            f"pick the most relevant URL and scrape it for deeper content.\n\n"
            f"Search Results:\n{state['search_results'][:800]}"
        )]
    })

    reader_messages = reader_result.get("messages", [])
    state["scraped_content"] = reader_messages[-1].content if reader_messages else ""

    print("\nscraped content: \n", state['scraped_content'])
    
    research_combined = (
        f"SEARCH RESULTS:\n{state['search_results']}\n\n"
        f"DETAILED SCRAPED CONTENT:\n{state['scraped_content']}"
    )

    state["report"] = writer_chain.invoke({
        "topic": topic,
        "research": research_combined
    })

    print("\n Final Report\n",state['report'])

    state["feedback"] = critic_chain.invoke({
        "report": state["report"]
    })
    print("\n critic report \n", state['feedback'])
    return state


if __name__ == "__main__":
    topic = input("\n Enter a research topic : ")
    research_pipeline(topic)

