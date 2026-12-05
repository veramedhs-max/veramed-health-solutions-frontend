import { memo, useState } from "react";

import { Star } from "lucide-react";

import {
    REVIEW_LIMITS,
    REVIEW_RATINGS,
} from "../review.constants";

import type {
    ReviewRating,
} from "../reviews.types";

interface StarRatingProps {
    rating: ReviewRating | 0;
    onChange: (rating: ReviewRating) => void;
    disabled?: boolean;
}

const RATING_LABELS: Record<ReviewRating, string> = {
    1: "Needs Improvement",
    2: "Fair",
    3: "Good",
    4: "Very Good",
    5: "Excellent!",
};

const StarRating = memo(function StarRating({
    rating,
    onChange,
    disabled = false,
}: StarRatingProps) {
    const [hovered, setHovered] = useState<ReviewRating | 0>(0);
    const activeValue = hovered || rating;

    return (
        <fieldset disabled={disabled}>
            <div className="flex items-center justify-between gap-2">
                <legend className="text-[13.5px] font-bold text-[#0F2942]">
                    Rate Your Overall Experience{" "}
                    <span className="text-[#C81018]">*</span>
                </legend>

                {activeValue > 0 && (
                    <span className="rounded-full border border-amber-200/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        {RATING_LABELS[activeValue as ReviewRating]}
                    </span>
                )}
            </div>

            <div
                onMouseLeave={() => setHovered(0)}
                className="mt-2 flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFA] py-3 px-3 sm:gap-2.5"
            >
                {REVIEW_RATINGS.map((star) => {
                    const isFilled = star <= activeValue;
                    return (
                        <button
                            key={star}
                            type="button"
                            aria-label={`Rate ${star} out of ${REVIEW_LIMITS.MAX_RATING} stars`}
                            aria-pressed={rating === star}
                            onMouseEnter={() => !disabled && setHovered(star)}
                            onClick={() => onChange(star)}
                            className="rounded-lg p-1.5 transition-transform duration-150 hover:scale-110 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008F91] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Star
                                size={30}
                                strokeWidth={1.6}
                                aria-hidden="true"
                                className={
                                    isFilled
                                        ? "fill-[#FFC107] text-[#F59E0B] drop-shadow-[0_2px_4px_rgba(245,158,11,0.25)]"
                                        : "fill-slate-200/70 text-slate-300"
                                }
                            />
                        </button>
                    );
                })}
            </div>
        </fieldset>
    );
});

export default StarRating;
