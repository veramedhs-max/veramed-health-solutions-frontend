import type { SpecialtyCategoryItem } from "@/store/specialistStore";

import type {
    TreatmentItem,
    TreatmentRelatedDoctor,
} from "@/store/treatmentStore";

import { SPECIALTY_KEYWORD_RULES } from "./SubTreatment.constants";

// Convert URL slug into a readable title
export const humanizeSlug = (slug?: string): string => {
    return (slug || "Treatments")
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
};

// Find doctors using specialty keyword rules
const findDoctorsByKeywords = (
    specialties: SpecialtyCategoryItem[],
    text: string
): TreatmentRelatedDoctor[] => {

    for (const rule of SPECIALTY_KEYWORD_RULES) {

        if (!rule.pattern.test(text)) continue;

        for (const candidateSlug of rule.specialtySlugs) {

            const matched = specialties.find(
                (specialty) =>
                    specialty.slug === candidateSlug &&
                    specialty.doctors?.length > 0
            );

            if (matched) {
                return matched.doctors;
            }
        }
    }

    return [];
};

// Match doctors with the active treatment
export const matchDoctorsFromSpecialties = (
    specialties: SpecialtyCategoryItem[],
    active: TreatmentItem,
    parentTitle?: string
): TreatmentRelatedDoctor[] => {

    if (!specialties.length) return [];

    // Priority 1: Directly associated specialty
    const directSpecSlug = active.relatedSpecialty?.slug;

    if (directSpecSlug) {

        const matched = specialties.find(
            (specialty) => specialty.slug === directSpecSlug
        );

        if (matched?.doctors?.length) {
            return matched.doctors;
        }
    }

    // Priority 2: Active treatment title and slug
    const primaryText = `${active.slug} ${active.title}`;

    const primaryDoctors = findDoctorsByKeywords(
        specialties,
        primaryText
    );

    if (primaryDoctors.length > 0) {
        return primaryDoctors;
    }

    // Priority 3: Treatment category and parent title
    const secondaryText =
        `${active.category ?? ""} ${parentTitle ?? ""}`;

    return findDoctorsByKeywords(
        specialties,
        secondaryText
    );
};