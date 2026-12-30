import { useState } from "react";
import { research } from "../services/researchService";

export function useResearch() {

    const [topic, setTopic] = useState("");
    const [status, setStatus] = useState("idle");

    const [searchResults, setSearchResults] = useState("");
    const [scrapedContent, setScrapedContent] = useState("");
    const [report, setReport] = useState("");
    const [feedback, setFeedback] = useState("");

    const [error, setError] = useState(null);


    // Start research
    const startResearch = async () => {

        if (!topic.trim()) return;

        setStatus("loading");
        setError(null);

        setSearchResults("");
        setScrapedContent("");
        setReport("");
        setFeedback("");

        try {

            const data = await research({ topic });

            setSearchResults(data.search_results);
            setScrapedContent(data.scraped_content);
            setReport(data.report);
            setFeedback(data.feedback);

            setStatus("success");

        } catch (error) {

            setError(
                error.response?.data?.detail ||
                error.message ||
                "Something went wrong."
            );

            setStatus("error");
        }
    };


    // Reset research
    const resetResearch = () => {
        setTopic("");
        setStatus("idle");
        setSearchResults("");
        setScrapedContent("");
        setReport("");
        setFeedback("");
        setError(null);
    };


    return {
        topic,
        setTopic,

        status,

        searchResults,
        scrapedContent,
        report,
        feedback,

        error,

        startResearch,
        resetResearch,
    };
}