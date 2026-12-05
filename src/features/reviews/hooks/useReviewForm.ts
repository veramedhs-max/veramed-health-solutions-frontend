import {
    useCallback,
    useRef,
    useState,
} from "react";

import type { FormEvent } from "react";

import {
    createReview,
    getReviewApiError,
} from "../api/reviews.api";

import {
    validateReviewForm,
    getFirstValidationError,
} from "../reviews.validation";

import type {
    PatientReview,
    ReviewFormValues,
    ReviewService,
} from "../reviews.types";

import {
    useReviewAttachments,
} from "./useReviewAttachments";

interface UseReviewFormOptions {
    onReviewCreated: (
        review: PatientReview | undefined
    ) => void | Promise<void>;
}

const INITIAL_FORM_VALUES: ReviewFormValues = {
    rating: 0,
    service: [],
    feedback: "",
    recommendation: "",
    country: "",
    consent: false,
};

export const useReviewForm = ({
    onReviewCreated,
}: UseReviewFormOptions) => {

    // Form state
    const [values, setValues] =
        useState<ReviewFormValues>(
            INITIAL_FORM_VALUES
        );

    const [error, setError] = useState("");

    const [successMessage, setSuccessMessage] =
        useState("");

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    // Prevent duplicate submissions
    const submittingRef = useRef(false);

    // Clear status messages
    const clearMessages = useCallback(() => {
        setError("");
        setSuccessMessage("");
    }, []);

    // Attachment management
    const {
        attachments,
        fileInputRef,
        remainingSlots,
        canAddAttachments,
        openFilePicker,
        handleFileChange,
        removeAttachment,
        clearAttachments,
    } = useReviewAttachments({
        onError: setError,
        onClearMessages: clearMessages,
    });

    // Update individual form fields
    const updateField = useCallback(
        <K extends keyof ReviewFormValues>(
            field: K,
            value: ReviewFormValues[K]
        ) => {
            if (submittingRef.current) return;

            setValues((previous) => ({
                ...previous,
                [field]: value,
            }));

            clearMessages();
        },
        [clearMessages]
    );

    // Select or deselect a service
    const handleServiceSelect = useCallback(
        (item: ReviewService) => {
            if (submittingRef.current) return;

            setValues((previous) => ({
                ...previous,
                service: previous.service.includes(item)
                    ? previous.service.filter(
                        (value) => value !== item
                    )
                    : [...previous.service, item],
            }));

            clearMessages();
        },
        [clearMessages]
    );

    // Reset form
    const resetForm = useCallback(() => {
        setValues(INITIAL_FORM_VALUES);
        clearAttachments();
    }, [clearAttachments]);

    // Submit review
    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (submittingRef.current) return;

        clearMessages();

        // Validate form
        const validationErrors =
            validateReviewForm(values);

        const validationError =
            getFirstValidationError(validationErrors);

        if (validationError) {
            setError(validationError);
            return;
        }

        submittingRef.current = true;
        setIsSubmitting(true);


        try {
            let createdReview: PatientReview | undefined;

            try {
                createdReview = await createReview({
                    ...values,
                    attachments: attachments.map(
                        ({ file }) => file
                    ),
                });
            } catch (err) {
                setError(
                    getReviewApiError(
                        err,
                        "Failed to submit your review. Please try again."
                    )
                );

                return;
            }

            // Reset only after successful submission
            resetForm();

            setSuccessMessage(
                "Thank you! Your review has been submitted."
            );

            // Update the public review list
            try {
                await onReviewCreated(createdReview);
            } catch (err) {
                console.error(
                    "Review submitted, but list update failed:",
                    err
                );
            }

        } finally {
            submittingRef.current = false;
            setIsSubmitting(false);
        }
    };

    return {
        values,
        error,
        successMessage,
        isSubmitting,
        updateField,
        handleServiceSelect,
        handleSubmit,

        attachments,
        fileInputRef,
        remainingSlots,
        canAddAttachments,
        openFilePicker,
        handleFileChange,
        removeAttachment,
    };
};