import ModalHeader from "./ModalComponents/ModalHeader.tsx";
import ModalFooter from "./ModalComponents/ModalFooter.tsx";
import ModalBody from "./ModalComponents/ModalBody.tsx";

export default function ResultModal(){
    return (
        <div role="dialog" aria-modal="true" aria-labelledby="modal-title"
             className="fixed inset-0 z-50 hidden peer-checked:flex items-center justify-center p-4 sm:p-6">
            <label htmlFor="show-results"
                   className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs cursor-pointer"></label>
            <div className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <ModalHeader />
                <ModalBody />
                <ModalFooter />


            </div>
        </div>
    );
}