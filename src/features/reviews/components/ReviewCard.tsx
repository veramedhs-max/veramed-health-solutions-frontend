import { memo } from "react";

import {
    BadgeCheck,
    Calendar,
    MapPin,
    Quote,
    Star,
    ThumbsUp,
    ZoomIn,
} from "lucide-react";

import {
    REVIEW_LIMITS,
    REVIEW_RATINGS,
} from "../review.constants";

import type {
    PatientReview,
} from "../reviews.types";

interface ReviewCardProps {
    review: PatientReview;
    onImageSelect?: (
        images: readonly string[],
        initialIndex: number,
        caption: string
    ) => void;
}

function formatReviewDate(isoDate?: string): string | null {
    if (!isoDate) return null;
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return null;
    return parsed.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
    });
}

function getInitials(label: string): string {
    const words = label
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    if (words.length === 0) return "VP";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

const ReviewCard = memo(function ReviewCard({
    review,
    onImageSelect,
}: ReviewCardProps) {
    const reviewText =
        review.experience || review.review || "";

    const reviewCountry =
        review.country ||
        review.location ||
        "International Patient";

    const services = review.services ?? [];
    const mediaUrls = review.mediaUrls ?? [];
    const formattedDate = formatReviewDate(review.createdAt);
    const isRecommended =
        !review.recommendation || review.recommendation === "Yes";

    const rating = Number.isFinite(review.rating)
        ? Math.min(
            REVIEW_LIMITS.MAX_RATING,
            Math.max(0, review.rating)
        )
        : 0;

    return (
        <article className="relative overflow-hidden rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_4px_20px_-6px_rgba(15,41,66,0.07)] transition-shadow duration-200 hover:shadow-[0_10px_28px_-8px_rgba(15,41,66,0.13)] sm:p-5">
            {/* Subtle Left Accent Strip */}
            <div
                aria-hidden="true"
                className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#128C7E] to-[#0F2942]"
            />

            {/* Author & Rating Header */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                    <div
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0F2942] to-[#128C7E] text-[12px] font-bold tracking-wide text-white shadow-xs"
                    >
                        {getInitials(reviewCountry)}
                    </div>

                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className="truncate text-[14px] font-bold leading-snug text-[#0F2942]">
                                {services[0] || "Patient Experience"}
                            </h3>

                            <BadgeCheck
                                size={14}
                                aria-label="Verified patient feedback"
                                className="shrink-0 text-[#128C7E]"
                            />
                        </div>

                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-slate-500">
                            <span className="inline-flex items-center gap-1">
                                <MapPin size={11} aria-hidden="true" className="shrink-0 text-slate-400" />
                                <span className="truncate">{reviewCountry}</span>
                            </span>

                            {formattedDate && (
                                <>
                                    <span aria-hidden="true" className="text-slate-300">
                                        •
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <Calendar size={11} aria-hidden="true" className="shrink-0 text-slate-400" />
                                        <span>{formattedDate}</span>
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Star Pill */}
                <div
                    role="img"
                    aria-label={`${rating} out of ${REVIEW_LIMITS.MAX_RATING} stars`}
                    className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-amber-200/80 bg-amber-50/85 px-2.5 py-1"
                >
                    {REVIEW_RATINGS.map((star) => (
                        <Star
                            key={star}
                            size={12}
                            strokeWidth={1.6}
                            aria-hidden="true"
                            className={
                                star <= rating
                                    ? "fill-[#FFC107] text-[#FFC107]"
                                    : "text-slate-300"
                            }
                        />
                    ))}
                    <span className="ml-1 text-[11px] font-extrabold tabular-nums text-amber-900">
                        {rating.toFixed(1)}
                    </span>
                </div>
            </div>

            {/* Review Quote */}
            {reviewText && (
                <div className="relative mt-3 rounded-xl bg-[#F8FAFA] px-3.5 py-3">
                    <Quote
                        size={15}
                        aria-hidden="true"
                        className="mb-1 text-[#128C7E]/35"
                    />
                    <p className="break-words text-[13px] leading-[1.6] text-slate-700 sm:text-[13.5px]">
                        “{reviewText}”
                    </p>
                </div>
            )}

            {/* Attached Patient Photos (if provided) */}
            {mediaUrls.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                    {mediaUrls.slice(0, 3).map((url, idx, displayedImages) => {
                        const caption = `${reviewCountry} • ${services[0] || "Patient Experience"}`;

                        return (
                            <button
                                key={`${review._id}-media-${idx}`}
                                type="button"
                                aria-label={`Enlarge patient photo ${idx + 1} of ${displayedImages.length}`}
                                aria-haspopup="dialog"
                                onClick={() =>
                                    onImageSelect?.(displayedImages, idx, caption)
                                }
                                className="group/photo relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-offset-1"
                            >
                                <img
                                    src={url}
                                    alt={`Patient shared photo ${idx + 1}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover/photo:scale-105"
                                />

                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-950/65 text-white shadow-xs transition-transform duration-200 group-hover/photo:scale-110"
                                >
                                    <ZoomIn size={12} />
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Services & Recommendation Footer */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                    {(services.length > 0 ? services : ["Medical Care"]).map((serviceItem) => (
                        <span
                            key={serviceItem}
                            className="rounded-full border border-[#128C7E]/15 bg-[#EDF7F6] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#0E6B60]"
                        >
                            {serviceItem}
                        </span>
                    ))}
                </div>

                {isRecommended && (
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-700">
                        <ThumbsUp size={11} aria-hidden="true" className="shrink-0" />
                        <span>Recommends Veramed</span>
                    </span>
                )}
            </div>
        </article>
    );
});

export default ReviewCard;
