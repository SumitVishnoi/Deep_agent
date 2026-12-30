export default function LoadingState() {
    return (
        <div role="status" aria-live="polite" className="mt-6 flex flex-col items-center rounded-2xl border border-indigo-100 bg-white px-6 py-12 text-center shadow-sm">
            <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-indigo-50">
                <div className="size-7 animate-spin rounded-full border-[3px] border-indigo-100 border-t-indigo-600" />
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">Researching your topic</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                Searching the web, gathering information, and preparing your report. This may take a moment.
            </p>
        </div>
    );
}