export default function ModalHeader() {
    return (
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 bg-white shrink-0">
            <div className="flex items-center gap-3 flex-wrap">
                <h2 id="modal-title" className="text-lg font-semibold text-slate-900">
                    Candidate Evaluation Report
                </h2>

                <span
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            Match Level: Strong Match
          </span>
            </div>

            <label htmlFor="show-results" aria-label="Close modal"
                   className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </label>
        </div>
    );
}