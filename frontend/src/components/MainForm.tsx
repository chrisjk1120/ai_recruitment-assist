import { useState } from "react";
import FormFooter from "./FormFooter.tsx";
import FileUploadForm from "./FileUploadForm.tsx";
import InputForm from "./InputForm.tsx";

type InputMode = "text" | "file";

export default function MainForm() {
    const [inputMode, setInputMode] = useState<InputMode>("text");

    return (
        <div className="w-full max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <FormSwitcher inputMode={inputMode} onModeChange={setInputMode} />
            <Form inputMode={inputMode} />
        </div>
    );
}

interface FormSwitcherProps {
    inputMode: InputMode;
    onModeChange: (mode: InputMode) => void;
}

export function FormSwitcher({ inputMode, onModeChange }: FormSwitcherProps) {
    return (
        <div className="px-6 pt-6 pb-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
                <h1 className="text-xl font-semibold text-slate-900">
                    Candidate Screening Analyzer
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Provide the candidate's resume and the job description to evaluate fit and generate interview
                    questions.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 shrink-0 sm:w-64">
                <label className="cursor-pointer flex items-center justify-center gap-2 rounded-lg py-2 px-3 text-sm font-medium text-slate-600 transition-all hover:text-slate-900 has-[:checked]:bg-white has-[:checked]:text-slate-900 has-[:checked]:shadow-sm">
                    <input
                        type="radio"
                        name="input_mode"
                        id="tab-text"
                        value="text"
                        className="sr-only"
                        checked={inputMode === "text"}
                        onChange={() => onModeChange("text")}
                    />
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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
                        value="file"
                        className="sr-only"
                        checked={inputMode === "file"}
                        onChange={() => onModeChange("file")}
                    />
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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

interface FormProps {
    inputMode: InputMode;
}
function handleSubmission(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    console.log(Object.fromEntries(formData.entries()));
    const resumeText = formData.get('resumeText');
    const jobDescriptionText = formData.get('jobDescription');

    const resumeFile = formData.get('resumeFile');
    const jobFile = formData.get('jobFile');

    // Ok next we need to find out which mode we are in.
    if(resumeText==null || jobDescriptionText==null)
    {
        // If true, assume fileupload
    } else {
        // If false, assume text input
    }


}
export function Form({ inputMode }: FormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    async function handleSubmission(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault();
        if (isSubmitting) return;
        setIsSubmitting(true);
    }
    return (
        <form className="p-6 space-y-6" onSubmit={handleSubmission}>
            {inputMode === "text" ? <InputForm /> : <FileUploadForm />}
            <FormFooter isSubmitting={isSubmitting} />
        </form>
    );
}