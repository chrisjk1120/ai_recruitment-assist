interface FormFooterProps {
    isSubmitting: boolean;
}
export default function FormFooter({ isSubmitting }:FormFooterProps) {
    return(          <div className="pt-4 flex items-center justify-between gap-3 border-t border-slate-100">
        <p className="text-xs text-slate-400">
            Evaluates candidate skill alignment, gaps, and suggested screening questions.
        </p>
        <button type="submit" disabled={isSubmitting} className="cursor-pointer inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition shrink-0 select-none" >
            {isSubmitting ? 'Please wait...' : 'Compare'}
        </button>
    </div>);
}