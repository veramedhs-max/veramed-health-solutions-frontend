import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import {
    getApprovedReviews,
    getReviewApiError,
} from "../api/reviews.api";

import type {
    PatientReview,
} from "../reviews.types";

export const useApprovedReviews = () => {
    const [reviews, setReviews] =
        useState<PatientReview[]>([]);

    const [isLoadingReviews, setIsLoadingReviews] =
        useState(true);

    const [reviewsError, setReviewsError] =
        useState("");

    const abortControllerRef =
        useRef<AbortController | null>(null);

    const recentReviewsRef =
        useRef<PatientReview[]>([]);

    // Fetch public patient reviews
    const fetchApprovedReviews = useCallback(async () => {
        // Cancel any previous active request
        abortControllerRef.current?.abort();

        const controller = new AbortController();

        abortControllerRef.current = controller;

        setIsLoadingReviews(true);
        setReviewsError("");

        try {
            const data = await getApprovedReviews(
                controller.signal
            );

            if (controller.signal.aborted) return;

            // Preserve newly created reviews that are
            // not yet included in the GET response
            const serverIds = new Set(
                data.map((review) => review._id)
            );

            recentReviewsRef.current =
                recentReviewsRef.current.filter(
                    (review) => !serverIds.has(review._id)
                );

            const uniqueReviews = new Map<string, PatientReview>();

            for (const review of [
                ...recentReviewsRef.current,
                ...data,
            ]) {
                if (!uniqueReviews.has(review._id)) {
                    uniqueReviews.set(review._id, review);
                }
            }

            setReviews(
                Array.from(uniqueReviews.values())
            );

        } catch (err) {
            if (controller.signal.aborted) return;

            setReviewsError(
                getReviewApiError(
                    err,
                    "Unable to load patient reviews. Please try again."
                )
            );

        } finally {
            if (!controller.signal.aborted) {
                setIsLoadingReviews(false);
            }

            if (abortControllerRef.current === controller) {
                abortControllerRef.current = null;
            }
        }
    }, []);

    // Fetch reviews on mount
    useEffect(() => {
        void fetchApprovedReviews();

        return () => {
            abortControllerRef.current?.abort();
        };
    }, [fetchApprovedReviews]);

    // Immediately display newly submitted review
    const handleReviewCreated = useCallback(
        async (review: PatientReview | undefined) => {
            if (!review?._id) {
                await fetchApprovedReviews();
                return;
            }

            recentReviewsRef.current = [
                review,
                ...recentReviewsRef.current.filter(
                    (item) => item._id !== review._id
                ),
            ];

            setReviews((previous) => [
                review,
                ...previous.filter(
                    (item) => item._id !== review._id
                ),
            ]);
        },
        [fetchApprovedReviews]
    );

    return {
        reviews,
        isLoadingReviews,
        reviewsError,
        fetchApprovedReviews,
        handleReviewCreated,
    };
};