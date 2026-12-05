import axios from "axios";

import { apiClient } from "@/lib/apiClient";

import {
    REVIEW_API_ENDPOINT,
} from "../review.constants";

import type {
    CreateReviewPayload,
    PatientReview,
    ReviewApiResponse,
} from "../reviews.types";

// Fetch patient reviews
export const getApprovedReviews = async (
    signal?: AbortSignal
): Promise<PatientReview[]> => {
    const response = await apiClient.get<
        ReviewApiResponse<PatientReview[]>
    >(`${REVIEW_API_ENDPOINT}/approved`, {
        signal,
    });

    return response.data.data ?? [];
};

// Submit a new patient review
export const createReview = async (
    payload: CreateReviewPayload,
    signal?: AbortSignal
): Promise<PatientReview | undefined> => {
    const formData = new FormData();

    formData.append("rating", String(payload.rating));

    payload.service.forEach((item) => {
        formData.append("service", item);
    });

    formData.append("feedback", payload.feedback.trim());
    formData.append("recommendation", payload.recommendation);
    formData.append("country", payload.country);
    formData.append("consent", String(payload.consent));

    payload.attachments.forEach((file) => {
        formData.append("attachments", file);
    });

    const response = await apiClient.post<
        ReviewApiResponse<PatientReview>
    >(REVIEW_API_ENDPOINT, formData, {
        signal,
    });

    return response.data.data;
};

// Normalize API errors
export const getReviewApiError = (
    error: unknown,
    fallbackMessage = "Something went wrong. Please try again."
): string => {
    if (
        axios.isAxiosError<{ message?: string }>(error)
    ) {
        const message = error.response?.data?.message;

        if (typeof message === "string" && message.trim()) {
            return message;
        }
    }

    return fallbackMessage;
};