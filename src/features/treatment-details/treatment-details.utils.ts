import {
    getParentTreatmentId,
    type TreatmentItem,
} from "@/store/treatmentStore";

import {
    DEFAULT_WHATSAPP_NUMBER,
    DEFAULT_CONSULTATION_MESSAGE,
    COMPANY_NAME,
    TREATMENT_SECTION_IDS,
} from "./treatment-details.constants";

import type {
    ParentTreatmentInfo,
    SectionLink,
} from "./treatment-details.types";


// Merge, Deduplicate & Sort Sub-Treatments

export const getSubTreatments = (
    selectedTreatment: TreatmentItem | null | undefined,
    allTreatments: TreatmentItem[]
): TreatmentItem[] => {

    if (!selectedTreatment) return [];

    const mergedMap = new Map<string, TreatmentItem>();

    // Sub-Treatments from Detail API

    if (Array.isArray(selectedTreatment.subTreatments)) {

        for (const subTreatment of selectedTreatment.subTreatments) {

            if (subTreatment?._id) {

                mergedMap.set(
                    subTreatment._id,
                    subTreatment
                );

            }

        }

    }

    // Sub-Treatments from Catalog

    for (const treatment of allTreatments) {

        if (
            getParentTreatmentId(treatment) ===
            selectedTreatment._id
        ) {

            mergedMap.set(treatment._id, treatment);

        }

    }

    return Array.from(mergedMap.values()).sort(
        (a, b) => (a.order ?? 0) - (b.order ?? 0)
    );

};


// Resolve Parent Treatment Information

export const resolveParentTreatment = (
    selectedTreatment: TreatmentItem | null | undefined,
    allTreatments: TreatmentItem[]
): ParentTreatmentInfo | null => {

    if (!selectedTreatment) return null;

    const parentRef = selectedTreatment.parentTreatment;

    if (!parentRef) return null;


    // Already Populated Parent Treatment

    if (
        typeof parentRef === "object" &&
        parentRef.slug &&
        parentRef.title
    ) {

        return {
            slug: parentRef.slug,
            title: parentRef.title,
        };

    }


    // Resolve Parent Treatment by ID

    const parentId = getParentTreatmentId(selectedTreatment);

    if (!parentId) return null;

    const matchedParent = allTreatments.find(
        (treatment) => treatment._id === parentId
    );

    if (!matchedParent) return null;

    return {
        slug: matchedParent.slug,
        title: matchedParent.title,
    };

};


// Generate Dynamic Section Navigation

export const buildTreatmentSectionLinks = (
    treatment: TreatmentItem | null | undefined,
    subTreatmentCount: number,
    doctorCount: number
): SectionLink[] => {

    if (!treatment) return [];

    const sections: SectionLink[] = [];


    // Overview

    if (treatment.overview?.trim()) {

        sections.push({
            id: TREATMENT_SECTION_IDS.OVERVIEW,
            label: "Overview",
        });

    }


    // Sub-Treatments

    if (subTreatmentCount > 0) {

        sections.push({
            id: TREATMENT_SECTION_IDS.SUB_TREATMENTS,
            label: `Sub-Treatments (${subTreatmentCount})`,
        });

    }


    // Procedures

    if (treatment.procedures?.length) {

        sections.push({
            id: TREATMENT_SECTION_IDS.PROCEDURES,
            label: "Procedures",
        });

    }


    // Specialists

    sections.push({
        id: TREATMENT_SECTION_IDS.SPECIALISTS,
        label: doctorCount > 0
            ? `Doctors (${doctorCount})`
            : "Specialists",
    });


    // Patient Journey

    sections.push({
        id: TREATMENT_SECTION_IDS.JOURNEY,
        label: "Care Journey",
    });


    // FAQs

    if (treatment.faqs?.length) {

        sections.push({
            id: TREATMENT_SECTION_IDS.FAQS,
            label: "FAQs",
        });

    }

    return sections;

};


// Check Clinical Snapshot Availability

export const hasTreatmentSnapshot = (
    treatment: TreatmentItem | null | undefined
): boolean => {

    return Boolean(
        treatment?.costRange ||
        treatment?.hospitalStay ||
        treatment?.recoveryTime
    );

};


// Normalize WhatsApp Number

export const normalizeWhatsAppNumber = (
    phone?: string | null
): string => {

    return (
        phone?.replace(/\D/g, "") ||
        DEFAULT_WHATSAPP_NUMBER
    );

};


// Generate Default Consultation Message

export const buildConsultationMessage = (
    treatmentTitle?: string | null
): string => {

    if (!treatmentTitle?.trim()) {

        return DEFAULT_CONSULTATION_MESSAGE;

    }

    return `Hello ${COMPANY_NAME}, I would like a free medical opinion and cost estimate for ${treatmentTitle}.`;

};


// Generate WhatsApp URL

export const buildWhatsAppUrl = (
    phone?: string | null,
    treatmentTitle?: string | null,
    customMessage?: string
): string => {

    const normalizedPhone = normalizeWhatsAppNumber(phone);

    const message =
        customMessage ||
        buildConsultationMessage(treatmentTitle);

    return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;

};


// Handle Image Fallback

export const handleImageFallback = (
    imageElement: HTMLImageElement,
    fallbackImage: string
): void => {

    const fallbackUrl = new URL(
        fallbackImage,
        window.location.href
    ).href;

    if (imageElement.src !== fallbackUrl) {

        imageElement.src = fallbackUrl;

    }

};


// Format Sub-Treatment Index

export const formatTreatmentIndex = (
    index: number
): string => {

    return String(index + 1).padStart(2, "0");

};