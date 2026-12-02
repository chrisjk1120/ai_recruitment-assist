export function WeakSkills() {
    return(
        <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-4">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-amber-950 flex items-center gap-2">
                    <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24"
                         stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round"
                              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                    </svg>
                    Weak or Missing Skills
                </h3>
                <span className="text-xs font-medium text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-full">3 gaps</span>
            </div>
            <ul className="space-y-2.5 text-sm">
                <li className="rounded-lg bg-white p-2.5 border border-amber-100 shadow-2xs">
                    <div className="font-medium text-slate-900">Docker &amp; Kubernetes</div>
                    <p className="text-xs text-slate-500 mt-0.5">Listed as preferred in the job posting; not
                        mentioned in resume.</p>
                </li>
                <li className="rounded-lg bg-white p-2.5 border border-amber-100 shadow-2xs">
                    <div className="font-medium text-slate-900">Automated Integration Testing</div>
                    <p className="text-xs text-slate-500 mt-0.5">Unit testing is present, but Testcontainers/CI
                        pipelines are missing.</p>
                </li>
                <li className="rounded-lg bg-white p-2.5 border border-amber-100 shadow-2xs">
                    <div className="font-medium text-slate-900">Cloud Hosting (AWS / Azure)</div>
                    <p className="text-xs text-slate-500 mt-0.5">Local/self-hosted deployment shown rather than
                        managed cloud services.</p>
                </li>
            </ul>
        </div>
    );
}
export function StrongSkills(){
    return(
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/30 p-4">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-emerald-950 flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24"
                         stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round"
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Strong Relevant Skills
                </h3>
                <span
                    className="text-xs font-medium text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">4 matched</span>
            </div>
            <ul className="space-y-2.5 text-sm">
                <li className="rounded-lg bg-white p-2.5 border border-emerald-100 shadow-2xs">
                    <div className="font-medium text-slate-900">Java &amp; Spring Boot</div>
                    <p className="text-xs text-slate-500 mt-0.5">Directly matches REST API and backend
                        architecture requirements.</p>
                </li>
                <li className="rounded-lg bg-white p-2.5 border border-emerald-100 shadow-2xs">
                    <div className="font-medium text-slate-900">SQL &amp; Relational Databases</div>
                    <p className="text-xs text-slate-500 mt-0.5">Proven schema design and query optimization
                        with MySQL/MariaDB.</p>
                </li>
                <li className="rounded-lg bg-white p-2.5 border border-emerald-100 shadow-2xs">
                    <div className="font-medium text-slate-900">Git &amp; Version Control</div>
                    <p className="text-xs text-slate-500 mt-0.5">Experience managing repositories and
                        collaborative workflows.</p>
                </li>
                <li className="rounded-lg bg-white p-2.5 border border-emerald-100 shadow-2xs">
                    <div className="font-medium text-slate-900">RESTful API Integration</div>
                    <p className="text-xs text-slate-500 mt-0.5">Built and consumed structured JSON endpoints
                        across full-stack apps.</p>
                </li>
            </ul>
        </div>
    );
}
export default function Skills()
{
    return(
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <StrongSkills />
            <WeakSkills />




        </section>
    );
}