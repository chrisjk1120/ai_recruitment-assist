export default function ModalFooter() {
    return (
            <div
                className="px-6 py-3.5 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-3 shrink-0">
                <label htmlFor="show-results"
                       className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition select-none">
                    Close
                </label>
            </div>

);
}