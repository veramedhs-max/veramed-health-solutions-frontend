import type { TreatmentItem } from "@/store/treatmentStore";

// Parent treatment information
export interface ParentTreatmentInfo {
    slug: string;
    title: string;
    image?: TreatmentItem["image"];
}

// Common consultation and WhatsApp actions
export interface TreatmentActionProps {
    onConsult: () => void;
    onWhatsApp: (customMessage?: string) => void;
}

// Doctor resolution hook
export interface UseSubTreatmentDoctorsProps {
    activeItem: TreatmentItem | null;
    immediateParentTitle: string;
    immediateParentDetail: TreatmentItem | null;
    rootParentDetail: TreatmentItem | null;
}

// Treatment actions hook
export interface UseSubTreatmentActionsProps {
    activeItem: TreatmentItem | null;
    immediateParentHref: string;
}

// Breadcrumb component
export interface SubTreatmentBreadcrumbProps {
    rootParentInfo: ParentTreatmentInfo;
    midSubParentInfo: ParentTreatmentInfo | null;
    isChildLevel: boolean;
    onBack: () => void;
}

// Hero image component
export interface SubTreatmentHeroImageProps {
    imageSrc: string;
    title: string;
}

// Hero component
export interface SubTreatmentHeroProps
    extends SubTreatmentBreadcrumbProps,
    TreatmentActionProps {
    treatment: TreatmentItem;
    heroImageSrc: string;
}

// Treatment metrics component
export interface SubTreatmentMetricsProps {
    treatment: TreatmentItem;
}

// Treatment overview component
export interface SubTreatmentOverviewProps {
    treatment: TreatmentItem;
    immediateParentTitle: string;
}

// Treatment procedures component
export interface SubTreatmentProceduresProps {
    procedures: NonNullable<TreatmentItem["procedures"]>;
}

// FAQ component
export interface SubTreatmentFAQsProps {
    faqs: NonNullable<TreatmentItem["faqs"]>;
}

// Sibling treatments component
export interface SiblingTreatmentsProps {
    siblingTreatments: TreatmentItem[];
    immediateParentTitle: string;
    immediateParentHref: string;
}

// Hospital quote card
export interface HospitalQuoteCardProps
    extends TreatmentActionProps {
    treatmentTitle: string;
}

// Parent treatment navigation card
export interface ParentTreatmentCardProps {
    immediateParentTitle: string;
    immediateParentHref: string;
    isChildLevel: boolean;
}

// Sidebar component
export interface SubTreatmentSidebarProps
    extends HospitalQuoteCardProps,
    ParentTreatmentCardProps { }

// Mobile sticky CTA component
export type SubTreatmentMobileCTAProps =
    TreatmentActionProps;

// Error / Not found component
export interface SubTreatmentNotFoundProps {
    loadError: string | null;
    immediateParentTitle: string;
    immediateParentHref: string;
}

// Consultation modal component
export interface SubTreatmentConsultationModalProps {
    treatmentTitle: string;
    onSuccess: () => void;
}