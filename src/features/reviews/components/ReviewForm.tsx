import { memo, useCallback } from "react";

import {
    Loader2,
    MessageSquarePlus,
    Send,
} from "lucide-react";

import StarRating from "./StarRating";
import ServiceSelector from "./ServiceSelector";
import FeedbackTextarea from "./FeedbackTextarea";
import PhotoUploader from "./PhotoUploader";
import RecommendationSelector from "./RecommendationSelector";
import CountrySelector from "./CountrySelector";
import ConsentCheckbox from "./ConsentCheckbox";
import ReviewFormStatus from "./ReviewFormStatus";

import { useReviewForm } from "../hooks/useReviewForm";

import type {
    PatientReview,
    Recommendation,
    ReviewCountry,
    ReviewRating,
} from "../reviews.types";

interface ReviewFormProps {
    onReviewCreated: (
        review: PatientReview | undefined
    ) => void | Promise<void>;
}

const ReviewForm = memo(function ReviewForm({
    onReviewCreated,
}: ReviewFormProps) {
    const {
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
    } = useReviewForm({
        onReviewCreated,
    });

    const {
        rating,
        service,
        feedback,
        recommendation,
        country,
        consent,
    } = values;

    const handleRatingChange = useCallback(
        (nextRating: ReviewRating) => {
            updateField("rating", nextRating);
        },
        [updateField]
    );

    const handleFeedbackChange = useCallback(
        (value: string) => {
            updateField("feedback", value);
        },
        [updateField]
    );

    const handleRecommendationChange = useCallback(
        (value: Recommendation) => {
            updateField("recommendation", value);
        },
        [updateField]
    );

    const handleCountryChange = useCallback(
        (value: ReviewCountry | "") => {
            updateField("country", value);
        },
        [updateField]
    );

    const handleConsentChange = useCallback(
        (checked: boolean) => {
            updateField("consent", checked);
        },
        [updateField]
    );

    return (
        <section
            aria-labelledby="review-form-heading"
            className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_10px_30px_-10px_rgba(15,41,66,0.1)] sm:p-6"
        >
            {/* Top Brand Accent Bar */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#008F91] via-[#128C7E] to-[#C81018]"
            />

            {/* Section Heading */}
            <div className="mb-5 flex items-start gap-3 border-b border-slate-100 pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF7F6] text-[#128C7E]">
                    <MessageSquarePlus size={20} aria-hidden="true" />
                </div>

                <div>
                    <h2
                        id="review-form-heading"
                        className="text-[19px] font-extrabold leading-tight tracking-tight text-[#0F2942] sm:text-[21px]"
                    >
                        Share Your Experience
                    </h2>

                    <p className="mt-1 text-[12px] leading-[1.45] text-slate-500">
                        Your honest feedback helps other international patients
                        make confident healthcare decisions.
                    </p>
                </div>
            </div>

            {/* Review Form */}
            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >
                <StarRating
                    rating={rating}
                    onChange={handleRatingChange}
                    disabled={isSubmitting}
                />

                <ServiceSelector
                    selectedServices={service}
                    onSelect={handleServiceSelect}
                    disabled={isSubmitting}
                />

                <FeedbackTextarea
                    value={feedback}
                    onChange={handleFeedbackChange}
                    disabled={isSubmitting}
                />

                <PhotoUploader
                    attachments={attachments}
                    fileInputRef={fileInputRef}
                    remainingSlots={remainingSlots}
                    canAddAttachments={canAddAttachments}
                    disabled={isSubmitting}
                    openFilePicker={openFilePicker}
                    onFileChange={handleFileChange}
                    onRemoveAttachment={removeAttachment}
                />

                <RecommendationSelector
                    value={recommendation}
                    onChange={handleRecommendationChange}
                    disabled={isSubmitting}
                />

                <CountrySelector
                    value={country}
                    onChange={handleCountryChange}
                    disabled={isSubmitting}
                />

                <ConsentCheckbox
                    checked={consent}
                    onChange={handleConsentChange}
                    disabled={isSubmitting}
                />

                <ReviewFormStatus
                    error={error}
                    successMessage={successMessage}
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C80E16] via-[#E50914] to-[#B80A12] px-4 py-2.5 text-[14.5px] font-bold text-white shadow-[0_8px_18px_-6px_rgba(200,16,24,0.45)] transition-[transform,filter] duration-200 hover:brightness-105 active:scale-[0.99] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C80E16] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2
                                size={19}
                                aria-hidden="true"
                                className="animate-spin"
                            />
                            <span>Submitting Review...</span>
                        </>
                    ) : (
                        <>
                            <Send
                                size={18}
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                            <span>Submit Patient Review</span>
                        </>
                    )}
                </button>
            </form>
        </section>
    );
});

export default ReviewForm;
