import { useResearch } from "../hooks/useResearch";

import ResearchForm from "../components/ResearchForm";
import LoadingState from "../components/LoadingState";
import ResearchReport from "../components/ResearchReport";
import SearchResults from "../components/SearchResults";
import CriticFeedback from "../components/CriticFeedback";

function App() {
    const {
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
    } = useResearch();

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#f7f8fc] px-4 py-8 text-slate-900 sm:px-6 sm:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/70 via-[#f7f8fc] to-transparent" />

            <div className="relative mx-auto max-w-5xl">
                <header className="mb-12 flex flex-col gap-10 sm:mb-16 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold tracking-tight text-white shadow-lg shadow-indigo-200">
                            D
                        </div>
                        <div>
                            <p className="text-lg font-bold tracking-tight text-slate-950">Deep Agent</p>
                            <p className="text-xs font-medium text-slate-500">Research workspace</p>
                        </div>
                    </div>
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm shadow-slate-200/60 backdrop-blur">
                        <span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
                        AI-POWERED RESEARCH
                    </div>
                </header>

                <section className="mb-9 max-w-3xl">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Turn a question into clarity</p>
                    <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-6xl">
                        Go deeper on
                        <span className="text-indigo-600"> what matters.</span>
                    </h1>
                    <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                        Explore a topic, bring the useful details together, and get a thoughtful report with sources to follow up on.
                    </p>
                </section>

                <ResearchForm
                    topic={topic}
                    setTopic={setTopic}
                    onSubmit={startResearch}
                    loading={status === "loading"}
                />

                {status === "idle" && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 px-1 text-sm text-slate-500">
                        <span className="font-medium text-slate-600">Your research, organized</span>
                        <span className="hidden size-1 rounded-full bg-slate-300 sm:block" />
                        <span>Web findings</span>
                        <span className="hidden size-1 rounded-full bg-slate-300 sm:block" />
                        <span>Clear synthesis</span>
                        <span className="hidden size-1 rounded-full bg-slate-300 sm:block" />
                        <span>Critical review</span>
                    </div>
                )}

                {status === "loading" && <LoadingState />}

                {status === "error" && (
                    <div role="alert" className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-900">
                        <div className="flex items-start gap-3">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-sm font-bold text-rose-700">!</span>
                            <div>
                                <h2 className="font-semibold">Research couldn’t be completed</h2>
                                <p className="mt-1 text-sm leading-6 text-rose-800">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {status === "success" && (
                    <section className="mt-12" aria-label="Research results">
                        <div className="mb-5 flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Your findings</p>
                                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Research results</h2>
                                <p className="mt-1 max-w-2xl text-sm text-slate-500">{topic}</p>
                            </div>
                            <button
                                type="button"
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                onClick={resetResearch}
                            >
                                <span aria-hidden="true" className="text-base leading-none">+</span>
                                New research
                            </button>
                        </div>

                        <div className="space-y-5">
                            <ResearchReport report={report} />
                            <CriticFeedback feedback={feedback} />
                            <SearchResults
                                results={searchResults}
                                scrapedContent={scrapedContent}
                            />
                        </div>
                    </section>
                )}

                <footer className="mt-16 border-t border-slate-200/80 pt-5 text-center text-xs text-slate-400 sm:text-left">
                    Deep Agent · A more considered way to research
                </footer>
            </div>
        </main>
    );
}

export default App;
