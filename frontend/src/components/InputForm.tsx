import { FormErrors } from "./MainForm.tsx";

interface InputFormProps {
    errors: FormErrors;
}

export default function InputForm({ errors }: InputFormProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
                <div className="flex items-center justify-between mb-2">
                    <label
                        htmlFor="resume-text"
                        className="text-sm font-medium text-slate-800 flex items-center gap-2"
                    >
                        <span className="inline-block w-2 h-2 rounded-full bg-indigo-500"></span>
                        Applicant Resume / CV
                    </label>
                    <span className="text-xs text-slate-400">Plain text</span>
                </div>
                <textarea
                    id="resume-text"
                    name="resumeText"
                    rows={12}
                    placeholder="Paste the candidate's experience, skills, and education here..."
                    className={`w-full flex-1 rounded-xl border p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition resize-y ${
                        errors.resume
                            ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20"
                    }`}
                />
                {errors.resume && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.resume}
                    </p>
                )}
            </div>

            <div className="flex flex-col">
                <div className="flex items-center justify-between mb-2">
                    <label
                        htmlFor="job-description"
                        className="text-sm font-medium text-slate-800 flex items-center gap-2"
                    >
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                        Job Description
                    </label>
                    <span className="text-xs text-slate-400">Role requirements</span>
                </div>
                <textarea
                    id="job-description"
                    name="jobDescription"
                    rows={12}
                    placeholder="Paste the job posting, responsibilities, and qualifications here..."
                    className={`w-full flex-1 rounded-xl border p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition resize-y ${
                        errors.jobDescription
                            ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20"
                    }`}
                />
                {errors.jobDescription && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.jobDescription}
                    </p>
                )}
            </div>
        </div>
    );
}