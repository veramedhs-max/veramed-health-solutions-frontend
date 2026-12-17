import fallbackHospitalImg from "@/assets/max-hospital.jpg";

export const HOSPITAL_API_ENDPOINTS = {
    FEATURED: "/api/v1/veramed/hospitals/featured",
    LIST: "/api/v1/veramed/hospitals",
} as const;

export const HOSPITAL_ROUTES = {
    ALL_HOSPITALS: "/hospitals",
    hospitalDetail: (slugOrId: string) =>
        `/hospitals/${encodeURIComponent(slugOrId)}`,
} as const;

export const HOSPITAL_DEFAULTS = {
    FALLBACK_IMAGE: fallbackHospitalImg,
    DEFAULT_LOCATION: "India",
    DEFAULT_ACCREDITATION: "NABH Accredited",
    DEFAULT_DESCRIPTION:
        "Multi-super specialty tertiary care hospital offering international patient coordination and advanced surgical programs.",
    MAX_VISIBLE_SPECIALTIES: 3,
    SKELETON_COUNT: 2,
} as const;
