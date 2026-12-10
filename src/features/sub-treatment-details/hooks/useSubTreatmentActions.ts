import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";

import type { TreatmentItem } from "@/store/treatmentStore";

interface UseSubTreatmentActionsProps {
    activeItem: TreatmentItem | null;
    immediateParentHref: string;
}

export const useSubTreatmentActions = ({
    activeItem,
    immediateParentHref,
}: UseSubTreatmentActionsProps) => {

    const navigate = useNavigate();

    // Consultation modal state
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Back navigation
    const handleBack = useCallback(() => {

        const historyIdx = (
            window.history.state as { idx?: number } | null
        )?.idx;

        if (typeof historyIdx === "number" && historyIdx > 0) {
            navigate(-1);
        } else {
            navigate(immediateParentHref || "/treatments");
        }

    }, [navigate, immediateParentHref]);

    // Open consultation modal
    const handleOpenConsult = useCallback(() => {
        setIsModalOpen(true);
    }, []);

    // Close consultation modal
    const handleCloseConsult = useCallback(() => {
        setIsModalOpen(false);
    }, []);

    // WhatsApp communication
    const handleWhatsApp = useCallback(
        (customMessage?: string) => {

            const phone =
                (activeItem?.whatsappNumber || "919953306560")
                    .replace(/\D/g, "") || "919953306560";

            const treatmentTitle =
                activeItem?.title || "medical treatment";

            const message =
                customMessage ||
                `Hello Veramed Health Solutions, I would like a doctor opinion and hospital cost estimate for ${treatmentTitle}.`;

            const text = encodeURIComponent(message);

            window.open(
                `https://wa.me/${phone}?text=${text}`,
                "_blank",
                "noopener,noreferrer"
            );

        },
        [activeItem?.whatsappNumber, activeItem?.title]
    );

    return {
        isModalOpen,
        setIsModalOpen,

        handleBack,
        handleOpenConsult,
        handleCloseConsult,
        handleWhatsApp,
    };
};