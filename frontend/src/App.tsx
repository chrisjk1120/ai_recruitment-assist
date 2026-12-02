import MainForm from "./components/MainForm.tsx";
import ResultModal from "./components/ResultModal.tsx";

export function App() {

return (
    <>
        <input type="checkbox" id="show-results" className="peer sr-only"/>
        <MainForm />
        <ResultModal />
    </>
);
}

export default App;