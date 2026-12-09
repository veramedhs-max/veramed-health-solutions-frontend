import { useCallback, useState } from "react";

import type { TreatmentItem } from "@/store/treatmentStore";

import { buildWhatsAppUrl } from "../treatment-details.utils";


export const useTreatmentConsultation = (
    treatment: TreatmentItem | null | undefined
) => {

    // Consultation Modal State

    const [isModalOpen, setIsModalOpen] =
        useState<boolean>(false);


    // Open Consultation Modal

    const openConsultation = useCallback(() => {

        setIsModalOpen(true);

    }, []);


    // Close Consultation Modal

    const closeConsultation = useCallback(() => {

        setIsModalOpen(false);

    }, []);


    // Treatment Information

    const treatmentTitle = treatment?.title;

    const whatsappNumber = treatment?.whatsappNumber;


    // WhatsApp Consultation Handler

    const handleWhatsApp = useCallback(
        (customMessage?: string) => {

            const whatsappUrl = buildWhatsAppUrl(
                whatsappNumber,
                treatmentTitle,
                customMessage
            );

            window.open(
                whatsappUrl,
                "_blank",
                "noopener,noreferrer"
            );

        },
        [whatsappNumber, treatmentTitle]
    );


    // Expose Consultation State & Actions

    return {
        isModalOpen,
        setIsModalOpen,
        openConsultation,
        closeConsultation,
        handleWhatsApp,
    };

};

export default useTreatmentConsultation;