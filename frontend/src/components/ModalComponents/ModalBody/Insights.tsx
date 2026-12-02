export default function Insights(){
    return(
        <section>
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                     stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                Actionable Hiring Insights
            </h3>
            <ul className="space-y-2">
                <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                        <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600">1</span>
                    <span>Strong core Java/Spring foundation makes the candidate viable for immediate backend tasks, provided onboarding includes DevOps/cloud mentoring.</span>
                </li>
                <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                        <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600">2</span>
                    <span>Probe production scale and traffic volume handled in previous projects, as resume metrics are currently high-level.</span>
                </li>
                <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                        <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600">3</span>
                    <span>Assess familiarity with containerized deployments early in the technical screen to gauge ramp-up time.</span>
                </li>
            </ul>
        </section>
    );
}