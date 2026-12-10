import { useCallback, useState } from "react";

export const useSubTreatmentFAQs = () => {

    const [openFaqIndex, setOpenFaqIndex] =
        useState<number | null>(0);

    const handleToggleFaq = useCallback((index: number) => {

        setOpenFaqIndex((previousIndex) =>
            previousIndex === index ? null : index
        );

    }, []);

    return {
        openFaqIndex,
        handleToggleFaq,
    };
};