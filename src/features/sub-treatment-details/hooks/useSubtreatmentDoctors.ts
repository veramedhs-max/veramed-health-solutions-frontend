import { useEffect, useMemo } from "react";

import { useSpecialistStore } from "@/store/specialistStore";

import type {
    TreatmentItem,
    TreatmentRelatedDoctor,
} from "@/store/treatmentStore";

import { matchDoctorsFromSpecialties } from "../subTreatment.utils";

interface UseSubTreatmentDoctorsProps {
    activeItem: TreatmentItem | null;
    immediateParentTitle: string;
    immediateParentDetail: TreatmentItem | null;
    rootParentDetail: TreatmentItem | null;
}

export const useSubTreatmentDoctors = ({
    activeItem,
    immediateParentTitle,
    immediateParentDetail,
    rootParentDetail,
}: UseSubTreatmentDoctorsProps) => {

    const specialties = useSpecialistStore(
        (state) => state.specialties
    );

    const fetchSpecialists = useSpecialistStore(
        (state) => state.fetchSpecialists
    );

    // Fetch specialist catalog
    useEffect(() => {
        void fetchSpecialists();
    }, [fetchSpecialists]);

    // Resolve doctors for the active treatment
    const resolvedDoctors = useMemo<TreatmentRelatedDoctor[]>(() => {

        if (!activeItem) return [];

        // Priority 1: Directly associated doctors
        if (activeItem.relatedDoctors?.length) {
            return activeItem.relatedDoctors;
        }

        // Priority 2: Match doctors from specialty catalog
        const fromSpecialtyCatalog = matchDoctorsFromSpecialties(
            specialties,
            activeItem,
            immediateParentTitle
        );

        if (fromSpecialtyCatalog.length > 0) {
            return fromSpecialtyCatalog;
        }

        // Priority 3: Immediate parent treatment doctors
        if (immediateParentDetail?.relatedDoctors?.length) {
            return immediateParentDetail.relatedDoctors;
        }

        // Priority 4: Root parent treatment doctors
        if (rootParentDetail?.relatedDoctors?.length) {
            return rootParentDetail.relatedDoctors;
        }

        return [];

    }, [
        activeItem,
        specialties,
        immediateParentTitle,
        immediateParentDetail,
        rootParentDetail,
    ]);

    return {
        resolvedDoctors,
    };
};