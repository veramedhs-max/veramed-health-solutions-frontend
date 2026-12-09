import { DialogContent } from "@/components/ui/dialog";

import ConsultationForm from "@/components/ConsultationModal";

interface TreatmentConsultationModalProps {
    onSuccess: () => void;
}

const TreatmentConsultationModal = ({
    onSuccess,
}: TreatmentConsultationModalProps) => {

    return (
        <DialogContent className="sm:max-w-[480px] max-w-[94vw] rounded-2xl p-0 border-none overflow-hidden">

            <ConsultationForm
                onSuccess={onSuccess}
            />

        </DialogContent>
    );
};

export default TreatmentConsultationModal;