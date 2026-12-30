export default function ResearchReport({ report }) {
    if (!report) return null;

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600" aria-hidden="true">✦</span>
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Synthesis</p>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">Research report</h3>
                </div>
            </div>
            <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-slate-700 sm:text-[15px]">
                {report}
            </pre>
        </section>
    );
}