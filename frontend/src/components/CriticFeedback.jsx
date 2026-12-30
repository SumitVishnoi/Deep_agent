export default function CriticFeedback({ feedback }) {
    if (!feedback) return null;

    return (
        <section className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700" aria-hidden="true">◎</span>
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">Quality check</p>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">AI critic evaluation</h3>
                </div>
            </div>
            <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-slate-700 sm:text-[15px]">
                {feedback}
            </pre>
        </section>
    );
}