import { countryData } from "@/lib/data/countries";

export const REVIEW_API_ENDPOINT = import.meta.env.DEV
    ? "http://localhost:5000/api/v1/veramed/review"
    : "/api/v1/veramed/review";

export const SERVICES = [
    "Complete Patient Care & Assistance",
    "Medical Consultation",
    "Treatment Planning",
    "Hospital Coordination",
    "Visa & Travel Assistance",
    "Airport Pickup",
    "Accommodation Assistance",
    "Post Treatment Support",
    "Other",
] as const;

export const COUNTRIES: readonly string[] = [
    ...countryData.map((item) => item.country),
    "Other",
];

export const REVIEW_RATINGS = [1, 2, 3, 4, 5] as const;

export const RECOMMENDATION_OPTIONS = [
    "Yes",
    "Maybe",
    "No",
] as const;

export const REVIEW_LIMITS = {
    MAX_ATTACHMENTS: 3,
    MAX_FILE_SIZE: 5 * 1024 * 1024,
    MAX_FEEDBACK_LENGTH: 500,
    MAX_RATING: 5,
    MIN_RATING: 1,
} as const;

export const ALLOWED_IMAGE_TYPES: readonly string[] = [
    "image/jpeg",
    "image/png",
    "image/webp",
];

export const REVIEW_ASSETS = {
    HERO_IMAGE: "/images/heroImage3.jpeg",
    PATIENT_THUMBNAIL: "/images/review-patient.webp",
    PATIENT_VIDEO: "/videos/patient-review.mp4",
} as const;