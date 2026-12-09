import type { TreatmentItem } from "@/store/treatmentStore";

import { TREATMENT_SECTION_IDS } from "./treatment-details.constants";


// Treatment Section ID

export type TreatmentSectionId =
    (typeof TREATMENT_SECTION_IDS)[keyof typeof TREATMENT_SECTION_IDS];


// Section Navigation

export interface SectionLink {
    id: TreatmentSectionId;
    label: string;
}


// Parent Treatment Information

export interface ParentTreatmentInfo {
    slug: string;
    title: string;
}


// Related Specialist

export type Specialist =
    NonNullable<TreatmentItem["relatedDoctors"]>[number];


// Treatment FAQ

export type TreatmentFAQ =
    NonNullable<TreatmentItem["faqs"]>[number];


// Consultation Actions

export interface ConsultationActions {
    onConsult: () => void;
    onWhatsApp: (customMessage?: string) => void;
}


// Treatment Hero Props

export interface TreatmentHeroProps extends ConsultationActions {
    treatment: TreatmentItem;
}


// Treatment Snapshot Props

export interface TreatmentSnapshotProps {
    treatment: TreatmentItem;
}


// Section Navigation Props

export interface TreatmentSectionNavProps {
    sections: SectionLink[];
}


// Treatment Overview Props

export interface TreatmentOverviewProps {
    overview?: string | null;
}


// Sub-Treatment Card Props

export interface SubTreatmentCardProps {
    subTreatment: TreatmentItem;
    parentSlug: string;
    index: number;
}


// Sub-Treatments Section Props

export interface SubTreatmentsSectionProps {
    treatment: TreatmentItem;
    subTreatments: TreatmentItem[];
}


// Treatment Procedures Props

export interface TreatmentProceduresProps {
    procedures?: string[] | null;
}


// Specialist Card Props

export interface SpecialistCardProps extends ConsultationActions {
    doctor: Specialist;
    treatmentTitle: string;
}


// Treatment Specialists Props

export interface TreatmentSpecialistsProps extends ConsultationActions {
    treatment: TreatmentItem;
    doctors: Specialist[];
}


// Treatment FAQs Props

export interface TreatmentFAQsProps {
    faqs?: TreatmentFAQ[] | null;
}


// Treatment Sidebar Props

export interface TreatmentSidebarProps extends ConsultationActions {
    treatment: TreatmentItem;
}


// Mobile Action Bar Props

export type TreatmentMobileActionsProps = ConsultationActions;


// Consultation Modal Props

export interface TreatmentConsultationModalProps {
    onSuccess: () => void;
}


// Treatment Not Found Props

export interface TreatmentNotFoundProps {
    error?: string | null;
}