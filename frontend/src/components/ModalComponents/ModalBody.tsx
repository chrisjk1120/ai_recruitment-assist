import Summary from "./ModalBody/Summary.tsx";
import Skills from "./ModalBody/Skills.tsx";
import Insights from "./ModalBody/Insights.tsx";
import InterviewQuestions from "./ModalBody/InterviewQuestions.tsx";

export default function ModalBody() {
    return (
        <div className="p-6 overflow-y-auto space-y-6">

            <Summary/>
            <Skills />
            <Insights />
            <InterviewQuestions />


        </div>
    );
}