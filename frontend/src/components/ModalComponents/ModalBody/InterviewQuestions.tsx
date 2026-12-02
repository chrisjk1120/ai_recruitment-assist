export default function InterviewQuestions() {
    return(
        <section className="rounded-xl border border-indigo-200/80 bg-indigo-50/30 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                <h3 className="text-sm font-semibold text-indigo-950 flex items-center gap-2">
                    <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                         stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round"
                              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                    </svg>
                    Suggested Interview Questions
                </h3>
                <span
                    className="text-xs text-indigo-600 font-medium">For recruiter &amp; hiring manager screening</span>
            </div>

            <ol className="space-y-2.5">
                <li className="flex items-start gap-3 rounded-lg bg-white p-3.5 border border-indigo-100 text-sm text-slate-700 shadow-2xs">
                    <span className="font-semibold text-indigo-600 shrink-0">Q1.</span>
                    <span>"Can you walk us through a Spring Boot service you built end-to-end, specifically how you handled validation, error responses, and database transactions?"</span>
                </li>
                <li className="flex items-start gap-3 rounded-lg bg-white p-3.5 border border-indigo-100 text-sm text-slate-700 shadow-2xs">
                    <span className="font-semibold text-indigo-600 shrink-0">Q2.</span>
                    <span>"Tell us about a slow SQL query or schema bottleneck you diagnosed—what tools did you use to inspect execution plans and resolve it?"</span>
                </li>
                <li className="flex items-start gap-3 rounded-lg bg-white p-3.5 border border-indigo-100 text-sm text-slate-700 shadow-2xs">
                    <span className="font-semibold text-indigo-600 shrink-0">Q3.</span>
                    <span>"We rely heavily on Docker and cloud CI/CD pipelines. What exposure have you had to containerizing applications or automating deployment workflows?"</span>
                </li>
            </ol>
        </section>
    );
}