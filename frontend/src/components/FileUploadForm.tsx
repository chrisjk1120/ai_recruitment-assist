import { FormErrors } from "./MainForm.tsx";

interface FileUploadFormProps {
    errors: FormErrors;
}

export default function FileUploadForm({ errors }: FileUploadFormProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <span className="text-sm font-medium text-slate-800 mb-2 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-indigo-500"></span>
                    Applicant Resume / CV File
                </span>
                <label
                    htmlFor="resume-file"
                    className={`flex flex-col items-center justify-center cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all ${
                        errors.resume
                            ? "border-red-400 bg-red-50/30 hover:border-red-500"
                            : "border-slate-300 hover:border-indigo-400 hover:bg-slate-50/80"
                    }`}
                >
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            />
                        </svg>
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-900">Upload Resume</p>
                    <p className="mt-1 text-xs text-slate-400">PDF, DOCX, TXT, or MD</p>
                    <input
                        id="resume-file"
                        name="resumeFile"
                        type="file"
                        accept=".pdf,.doc,.docx,.txt,.md"
                        className="mt-4 block w-full max-w-[220px] text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-indigo-600 hover:file:bg-indigo-100"
                    />
                </label>
                {errors.resume && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.resume}
                    </p>
                )}
            </div>

            <div>
                <span className="text-sm font-medium text-slate-800 mb-2 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                    Job Description File
                </span>
                <label
                    htmlFor="job-file"
                    className={`flex flex-col items-center justify-center cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all ${
                        errors.jobDescription
                            ? "border-red-400 bg-red-50/30 hover:border-red-500"
                            : "border-slate-300 hover:border-emerald-400 hover:bg-slate-50/80"
                    }`}
                >
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            />
                        </svg>
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-900">Upload Job Posting</p>
                    <p className="mt-1 text-xs text-slate-400">PDF, DOCX, TXT, or MD</p>
                    <input
                        id="job-file"
                        name="jobFile"
                        type="file"
                        accept=".pdf,.doc,.docx,.txt,.md"
                        className="mt-4 block w-full max-w-[220px] text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-emerald-600 hover:file:bg-emerald-100"
                    />
                </label>
                {errors.jobDescription && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.jobDescription}
                    </p>
                )}
            </div>
        </div>
    );
}