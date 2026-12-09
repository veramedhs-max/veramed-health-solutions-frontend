import {
    FileText,
    Plane,
    Stethoscope,
    HeartHandshake,
} from "lucide-react";


// Default WhatsApp Number

export const DEFAULT_WHATSAPP_NUMBER = "919953306560";


// Patient Journey Steps

export const PATIENT_JOURNEY_STEPS = [
    {
        step: "01",
        title: "Medical Review",
        text: "Share reports for a free specialist evaluation within 24 hrs.",
        icon: FileText,
    },
    {
        step: "02",
        title: "Visa & Travel",
        text: "Official hospital invitation letter & fast-track visa support.",
        icon: Plane,
    },
    {
        step: "03",
        title: "Hospital Care",
        text: "Airport pickup, translator & priority admission in India.",
        icon: Stethoscope,
    },
    {
        step: "04",
        title: "Safe Recovery",
        text: "Post-discharge care and remote doctor follow-ups at home.",
        icon: HeartHandshake,
    },
];


// Concierge Benefits

export const CONCIERGE_BENEFITS = [
    "Zero consultation or coordination fee",
    "Direct hospital billing — no hidden markups",
    "Dedicated Arabic, Russian, French & Swahili desk",
];


// Treatment Section IDs

export const TREATMENT_SECTION_IDS = {
    OVERVIEW: "overview",
    SUB_TREATMENTS: "sub-treatments",
    PROCEDURES: "procedures",
    SPECIALISTS: "specialists",
    JOURNEY: "journey",
    FAQS: "faqs",
} as const;


// Treatment Error Messages

export const TREATMENT_ERROR_MESSAGES = {
    NOT_FOUND: "Treatment Not Found",

    LOAD_FAILED:
        "The requested treatment details could not be loaded.",
} as const;


// Default Consultation Message

export const DEFAULT_CONSULTATION_MESSAGE =
    "Hello Veramed Health Solutions, I would like a free medical consultation.";


// Company Information

export const COMPANY_NAME = "Veramed Health Solutions";