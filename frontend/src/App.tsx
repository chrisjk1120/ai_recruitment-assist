import MainForm from "./components/MainForm.tsx";
import ResultModal from "./components/ResultModal.tsx";

export function App() {

    return (
        <>
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <MainForm/>
                <ResultModal/>
            </div>

        </>
    );
}

export default App;

