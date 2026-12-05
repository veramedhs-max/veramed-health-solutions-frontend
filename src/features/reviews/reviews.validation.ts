import {
    REVIEW_LIMITS,
    REVIEW_RATINGS,
    ALLOWED_IMAGE_TYPES,
    SERVICES,
    COUNTRIES,
    RECOMMENDATION_OPTIONS,
} from "./review.constants";

import type {
    ReviewFormValues,
    ReviewFormErrors,
} from "./reviews.types";

// Validate review form
export const validateReviewForm = (
    values: ReviewFormValues
): ReviewFormErrors => {
    const errors: ReviewFormErrors = {};

    // Rating validation
    if (
        values.rating === 0 ||
        !REVIEW_RATINGS.includes(values.rating)
    ) {
        errors.rating = "Please select your overall rating.";
    }

    // Services validation
    if (values.service.length === 0) {
        errors.service = "Please select at least one service.";
    } else if (
        values.service.some(
            (service) => !SERVICES.includes(service)
        )
    ) {
        errors.service = "Invalid service selected.";
    }

    // Feedback validation
    if (!values.feedback.trim()) {
        errors.feedback = "Please share your experience.";
    } else if (
        values.feedback.length >
        REVIEW_LIMITS.MAX_FEEDBACK_LENGTH
    ) {
        errors.feedback =
            `Feedback cannot exceed ${REVIEW_LIMITS.MAX_FEEDBACK_LENGTH} characters.`;
    }

    // Recommendation validation
    if (
        !values.recommendation ||
        !RECOMMENDATION_OPTIONS.includes(
            values.recommendation
        )
    ) {
        errors.recommendation =
            "Please select your recommendation.";
    }

    // Optional country validation
    if (
        values.country &&
        !COUNTRIES.includes(values.country)
    ) {
        errors.country = "Please select a valid country.";
    }

    return errors;
};

// Get first validation error
export const getFirstValidationError = (
    errors: ReviewFormErrors
): string | null => {
    return Object.values(errors)[0] ?? null;
};

// Validate attachment count
export const validateAttachmentCount = (
    existingCount: number,
    incomingCount: number
): string | null => {
    if (
        existingCount + incomingCount >
        REVIEW_LIMITS.MAX_ATTACHMENTS
    ) {
        return `You can upload a maximum of ${REVIEW_LIMITS.MAX_ATTACHMENTS} photos.`;
    }

    return null;
};

// Validate individual attachment
export const validateAttachment = (
    file: File
): string | null => {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        return "Only JPG, PNG and WEBP images are allowed.";
    }

    if (file.size === 0) {
        return "Empty image files are not allowed.";
    }

    if (file.size > REVIEW_LIMITS.MAX_FILE_SIZE) {
        const maxSizeMB =
            REVIEW_LIMITS.MAX_FILE_SIZE / (1024 * 1024);

        return `Each image must not exceed ${maxSizeMB} MB.`;
    }

    return null;
};