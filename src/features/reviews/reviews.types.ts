import type {
    SERVICES,
    COUNTRIES,
    RECOMMENDATION_OPTIONS,
    REVIEW_RATINGS,
} from "./review.constants";

// Derived Types
export type Recommendation =
    (typeof RECOMMENDATION_OPTIONS)[number];

export type ReviewService =
    (typeof SERVICES)[number];

export type ReviewCountry =
    (typeof COUNTRIES)[number];

export type ReviewRating =
    (typeof REVIEW_RATINGS)[number];

// Uploaded Attachment
export interface Attachment {
    id: string;
    file: File;
    preview: string;
}

// Patient Review
export interface PatientReview {
    _id: string;
    rating: number;
    services?: string[];
    experience?: string;
    review?: string;
    recommendation?: string;
    country?: string;
    location?: string;
    mediaUrls?: string[];
    createdAt?: string;
}

// Curated Cloudinary Video Story Input
export interface VideoStoryInput {
    readonly id: string;
    readonly title: string;
    readonly specialtyBadge: string;
    readonly quote: string;
    readonly country: string;
    readonly flag?: string;
    readonly treatment: string;
    readonly hospital: string;
    readonly rating: ReviewRating;
    readonly rawVideoUrl: string;
    readonly customPosterUrl?: string;
}

// Resolved Video Story (with f_auto,q_auto video & poster URLs)
export interface VideoStory extends VideoStoryInput {
    readonly videoUrl: string;
    readonly posterUrl?: string;
}

// Review Form State
export interface ReviewFormValues {
    rating: ReviewRating | 0;
    service: ReviewService[];
    feedback: string;
    recommendation: Recommendation | "";
    country: ReviewCountry | "";
    consent: boolean;
}

// Create Review Payload
export interface CreateReviewPayload
    extends ReviewFormValues {
    attachments: File[];
}

// API Response
export interface ReviewApiResponse<T> {
    success: boolean;
    message?: string;
    data?: T;
}

// Form Validation Errors
export type ReviewFormErrors = Partial<
    Record<
        keyof ReviewFormValues | "attachments",
        string
    >
>;