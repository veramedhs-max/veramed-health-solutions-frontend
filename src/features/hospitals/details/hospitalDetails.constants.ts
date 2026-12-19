export const HOSPITAL_DETAILS_API_PATH = "/hospitals";
export const HOSPITAL_DETAILS_NAVIGATION = {
    HOME_PATH: "/",
    HOSPITALS_PATH: "/hospitals",
    HOME_LABEL: "Home",
    HOSPITALS_LABEL: "Hospitals",
} as const;

export const HOSPITAL_DETAILS_HERO = {
    HOSPITAL_TYPE_LABEL: "Hospital type",
    SPECIALITIES_LABEL: "Specialities",
} as const;

export const HOSPITAL_DETAILS_OVERVIEW = {
    TITLE_PREFIX: "About",
    READ_MORE: "Read full overview",
    READ_LESS: "Show less",
    PREVIEW_LENGTH: 300,
} as const;

export const HOSPITAL_DETAILS_CERTIFICATES = {
    TITLE: "Accreditations & Certifications",
    VIEW_CERTIFICATE: "View Certificate",
} as const;

export const HOSPITAL_DETAILS_DOCTORS = {
    TITLE: "Specialist Doctors",

    INITIAL_VISIBLE_COUNT: 4,

    VIEW_ALL: "View All Doctors",
    SHOW_FEWER: "Show Less",

    VIEW_EXPERTISE: "View Expertise",
    HIDE_EXPERTISE: "Hide Expertise",

    EMPTY_MESSAGE:
        "Specialist doctor information is currently unavailable.",
} as const;

export const HOSPITAL_DETAILS_UNAVAILABLE_VALUES = [
    "",
    "-",
    "—",
    "n/a",
    "not verified",
    "not available",
    "not provided",
    "unknown",
    "null",
    "undefined",
] as const;

export const HOSPITAL_DETAILS_STOCK_IMAGE_HOSTS = [
    "images.unsplash.com",
    "unsplash.com",
] as const;

export const HOSPITAL_DETAILS_CTA = {
    TITLE: "Planning Treatment in India?",

    DESCRIPTION:
        "Get assistance with specialist consultations, treatment estimates and planning your medical visit.",

    BUTTON_LABEL: "Get Free Consultation",
} as const;

export const HOSPITAL_DETAILS_ERROR_STATE = {
    TITLE: "Unable to Load Hospital Details",

    DESCRIPTION:
        "Something went wrong while fetching the hospital information. Please try again.",

    RETRY: "Try Again",
} as const;

export const HOSPITAL_DETAILS_NOT_FOUND = {
    TITLE: "Hospital Not Found",

    DESCRIPTION:
        "The hospital you are looking for may be unavailable or no longer listed.",

    BACK_BUTTON: "Explore Hospitals",
} as const;

export const HOSPITAL_DETAILS_SKELETON = {
    DOCTOR_COUNT: 2,
    CERTIFICATE_COUNT: 2,
} as const;