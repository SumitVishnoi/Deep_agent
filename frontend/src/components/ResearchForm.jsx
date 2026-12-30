export default function ResearchForm({
    topic,
    setTopic,
    onSubmit,
    loading,
}) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <form
            className="rounded-3xl border border-white bg-white p-3 shadow-[0_24px_70px_-35px_rgba(30,41,59,0.3)] ring-1 ring-slate-200/80 sm:p-5"
            onSubmit={handleSubmit}
        >
            <label htmlFor="topic" className="mb-3 block px-2 pt-1 text-sm font-semibold text-slate-800">
                What would you like to explore?
            </label>
            <textarea
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Try “How is AI changing climate science?”"
                rows={3}
                disabled={loading}
                aria-describedby="topic-hint"
                className="block min-h-32 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-4 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-60"
            />
            <div className="flex flex-col gap-3 px-1 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p id="topic-hint" className="text-xs leading-5 text-slate-500">
                    Specific questions tend to lead to more useful findings.
                </p>
                <button
                    type="submit"
                    disabled={loading || !topic.trim()}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                >
                    {loading ? (
                        <>
                            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            Researching
                        </>
                    ) : (
                        <>
                            Start research
                            <span aria-hidden="true" className="text-base">→</span>
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}