import InputForm from "./InputForm.tsx";
import FileUploadForm from "./FileUploadForm.tsx";
import FormFooter from "./FormFooter.tsx";
import { useState, useEffect } from "react";

export interface FormErrors {
    resume?: string;
    jobDescription?: string;
    general?: string;
}

export enum InputMode {
    Text = "text",
    File = "file",
}

export interface SkillAssessment {
    skill: string;
    comment: string;
}

export interface AnalysisResponse {
    match_level: string;
    applicant_summary: string;
    strong_relevant_skills: SkillAssessment[];
    weak_skills: SkillAssessment[];
    actionable_insights: string[];
    interview_questions: string[];
}

interface ModeSwitcherProps {
    inputMode: InputMode;
    onModeChange: (mode: InputMode) => void;
}

interface ResultsModalProps {
    data: AnalysisResponse;
    onClose: () => void;
}

export function ModeSwitcher({ inputMode, onModeChange }: ModeSwitcherProps) {
    return (
        <div className="px-6 pt-6 pb-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
                <h1 className="text-xl font-semibold text-slate-900">
                    Candidate Screening Analyzer
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Provide the candidate's resume and the job description to evaluate fit and generate interview questions.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 shrink-0 sm:w-64">
                <label className="cursor-pointer flex items-center justify-center gap-2 rounded-lg py-2 px-3 text-sm font-medium text-slate-600 transition-all hover:text-slate-900 has-[:checked]:bg-white has-[:checked]:text-slate-900 has-[:checked]:shadow-sm">
                    <input
                        type="radio"
                        name="input_mode"
                        id="tab-text"
                        className="sr-only"
                        checked={inputMode === InputMode.Text}
                        onChange={() => onModeChange(InputMode.Text)}
                    />
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                    </svg>
                    <span>Paste Text</span>
                </label>

                <label className="cursor-pointer flex items-center justify-center gap-2 rounded-lg py-2 px-3 text-sm font-medium text-slate-600 transition-all hover:text-slate-900 has-[:checked]:bg-white has-[:checked]:text-slate-900 has-[:checked]:shadow-sm">
                    <input
                        type="radio"
                        name="input_mode"
                        id="tab-file"
                        className="sr-only"
                        checked={inputMode === InputMode.File}
                        onChange={() => onModeChange(InputMode.File)}
                    />
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                        />
                    </svg>
                    <span>Upload Files</span>
                </label>
            </div>
        </div>
    );
}

function getMatchBadgeClasses(matchLevel: string): string {
    const normalized = matchLevel.toLowerCase();
    if (normalized.includes("strong") || normalized.includes("high")) {
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
    if (normalized.includes("moderate") || normalized.includes("medium") || normalized.includes("partial")) {
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
    return "bg-rose-50 text-rose-700 border-rose-200";
}

function ResultsModal({ data, onClose }: ResultsModalProps) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden">
                {/* Modal Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <h2 id="modal-title" className="text-lg font-semibold text-slate-900">
                            Screening Analysis Results
                        </h2>
                        <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getMatchBadgeClasses(
                                data.match_level
                            )}`}
                        >
                            Match: {data.match_level}
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 rounded-lg p-1 transition"
                        aria-label="Close modal"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700">
                    {/* Applicant Summary */}
                    <div>
                        <h3 className="font-semibold text-slate-900 mb-1.5">Applicant Summary</h3>
                        <p className="text-slate-600 leading-relaxed">{data.applicant_summary}</p>
                    </div>

                    {/* Strong & Weak Skills */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-xl bg-emerald-50/60 border border-emerald-100 p-4 space-y-3">
                            <h3 className="font-semibold text-emerald-900">Strong Relevant Skills</h3>
                            {data.strong_relevant_skills?.length > 0 ? (
                                <ul className="space-y-2.5">
                                    {data.strong_relevant_skills.map((item, idx) => (
                                        <li key={idx} className="text-emerald-900">
                                            <span className="font-medium block">{item.skill}</span>
                                            <span className="text-xs text-emerald-700 leading-relaxed block mt-0.5">
                                                {item.comment}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-xs text-emerald-700">No specific strengths highlighted.</p>
                            )}
                        </div>

                        <div className="rounded-xl bg-amber-50/60 border border-amber-100 p-4 space-y-3">
                            <h3 className="font-semibold text-amber-900">Skill Gaps & Areas to Probe</h3>
                            {data.weak_skills?.length > 0 ? (
                                <ul className="space-y-2.5">
                                    {data.weak_skills.map((item, idx) => (
                                        <li key={idx} className="text-amber-900">
                                            <span className="font-medium block">{item.skill}</span>
                                            <span className="text-xs text-amber-700 leading-relaxed block mt-0.5">
                                                {item.comment}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-xs text-amber-700">No significant skill gaps identified.</p>
                            )}
                        </div>
                    </div>

                    {/* Actionable Insights */}
                    {data.actionable_insights?.length > 0 && (
                        <div className="rounded-xl bg-indigo-50/50 border border-indigo-100 p-4">
                            <h3 className="font-semibold text-indigo-950 mb-2">Actionable Insights</h3>
                            <ul className="list-disc list-inside space-y-1.5 text-indigo-900">
                                {data.actionable_insights.map((insight, idx) => (
                                    <li key={idx}>{insight}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Interview Questions */}
                    {data.interview_questions?.length > 0 && (
                        <div>
                            <h3 className="font-semibold text-slate-900 mb-2">Recommended Interview Questions</h3>
                            <ol className="list-decimal list-inside space-y-2 text-slate-600">
                                {data.interview_questions.map((question, idx) => (
                                    <li key={idx} className="leading-relaxed">
                                        {question}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    )}
                </div>

                {/* Modal Footer */}
                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function Form() {
    const [inputMode, setInputMode] = useState<InputMode>(InputMode.Text);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});
    const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);

    useEffect(() => {
        setErrors({});
    }, [inputMode]);

    async function handleSubmission(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (isSubmitting) return;

        const formData = new FormData(event.currentTarget);
        const validationErrors: FormErrors = {};

        const resume = formData.get("resumeText")?.toString().trim() ?? "";
        const job_requirements = formData.get("jobDescription")?.toString().trim() ?? "";
        const resumeFile = formData.get("resumeFile") as File | null;
        const jobFile = formData.get("jobFile") as File | null;

        if (inputMode === InputMode.Text) {
            if (!resume) {
                validationErrors.resume = "Please paste the candidate's resume.";
            }
            if (!job_requirements) {
                validationErrors.jobDescription = "Please paste the job description.";
            }
        } else {
            if (!resumeFile || resumeFile.size === 0) {
                validationErrors.resume = "Please upload a resume file.";
            }
            if (!jobFile || jobFile.size === 0) {
                validationErrors.jobDescription = "Please upload a job description file.";
            }
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        setIsSubmitting(true);

        try {
            let response: Response;

            if (inputMode === InputMode.Text) {
                const params = new URLSearchParams({
                    resume,
                    job_requirements,
                });

                response = await fetch("/api/v1/ai/match", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: params.toString(),
                });

            } else {
                response = await fetch("/api/v1/ai/matchfromfile", {
                    method: "POST",
                    body: formData,
                });
            }

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                throw new Error(errorData?.message || `Server error (${response.status})`);
            }

            const rawData = await response.json();

            // Safely normalize response in case backend returns double-encoded JSON string or missing arrays
            const parsedData: AnalysisResponse = {
                match_level: rawData.match_level ?? "Unknown",
                applicant_summary: rawData.applicant_summary ?? "",
                strong_relevant_skills: Array.isArray(rawData.strong_relevant_skills)
                    ? rawData.strong_relevant_skills
                    : [],
                weak_skills: Array.isArray(rawData.weak_skills) ? rawData.weak_skills : [],
                actionable_insights: Array.isArray(rawData.actionable_insights)
                    ? rawData.actionable_insights
                    : [],
                interview_questions: Array.isArray(rawData.interview_questions)
                    ? rawData.interview_questions
                    : [],
            };

            setAnalysisResult(parsedData);
        } catch (error) {
            setErrors({
                general:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong while analyzing. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div>
            <ModeSwitcher inputMode={inputMode} onModeChange={setInputMode} />

            <form className="p-6 space-y-6" onSubmit={handleSubmission} noValidate>
                {errors.general && (
                    <div className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                        {errors.general}
                    </div>
                )}

                {inputMode === InputMode.Text ? (
                    <InputForm errors={errors} />
                ) : (
                    <FileUploadForm errors={errors} />
                )}

                <FormFooter isSubmitting={isSubmitting} />
            </form>

            {analysisResult && (
                <ResultsModal
                    data={analysisResult}
                    onClose={() => setAnalysisResult(null)}
                />
            )}
        </div>
    );
}