export default function SearchResults({ results, scrapedContent }) {
    if (!results && !scrapedContent) return null;

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700" aria-hidden="true">↗</span>
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">Supporting evidence</p>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">Research sources</h3>
                </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
                <div>
                    <h4 className="mb-3 text-sm font-semibold text-slate-800">Web search results</h4>
                    <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 font-sans text-sm leading-6 text-slate-600">
                {results || "No search results available."}
                    </pre>
                </div>
                <div>
                    <h4 className="mb-3 text-sm font-semibold text-slate-800">Collected content</h4>
                    <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 font-sans text-sm leading-6 text-slate-600">
                {scrapedContent || "No scraped content available."}
                    </pre>
                </div>
            </div>
        </section>
    );
}