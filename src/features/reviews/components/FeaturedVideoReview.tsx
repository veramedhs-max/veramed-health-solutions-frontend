import { memo } from "react";

import {
    BadgeCheck,
    Building2,
    Play,
    Quote,
    Star,
    Video,
} from "lucide-react";

import {
    REVIEW_ASSETS,
    REVIEW_LIMITS,
    REVIEW_RATINGS,
} from "../review.constants";

interface FeaturedVideoReviewProps {
    onPlay: () => void;
}

const FeaturedVideoReview = memo(
    function FeaturedVideoReview({
        onPlay,
    }: FeaturedVideoReviewProps) {
        return (
            <article className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_28px_-8px_rgba(15,41,66,0.1)] transition-shadow duration-300 hover:shadow-[0_14px_34px_-8px_rgba(15,41,66,0.16)]">
                {/* Widescreen Video Preview Header */}
                <button
                    type="button"
                    aria-label="Play patient testimonial video"
                    aria-haspopup="dialog"
                    onClick={onPlay}
                    className="relative block aspect-video w-full overflow-hidden bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-inset"
                >
                    <img
                        src={REVIEW_ASSETS.PATIENT_THUMBNAIL}
                        alt="Patient video testimonial preview"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                    />

                    {/* Subtle Top & Bottom Gradient Scrims */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-950/60 via-slate-950/20 to-transparent"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent"
                    />

                    {/* Top-Left Featured Pill */}
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/65 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-white backdrop-blur-xs">
                        <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#E50914]"
                        />
                        <Video size={12} aria-hidden="true" />
                        <span>Featured Video Story</span>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-white">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E50914] px-3 py-1 text-[11px] font-bold text-white shadow-md transition-transform duration-200 group-hover:scale-[1.02]">
                            <Play
                                size={12}
                                fill="white"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            <span>Watch Patient Story</span>
                        </span>

                        <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 text-[10.5px] font-medium text-white/95">
                            Orthopedic Care
                        </span>
                    </div>
                </button>

                {/* Editorial Testimonial Content */}
                <div className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div
                            role="img"
                            aria-label={`${REVIEW_LIMITS.MAX_RATING} out of ${REVIEW_LIMITS.MAX_RATING} stars`}
                            className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50/80 px-2.5 py-1"
                        >
                            {REVIEW_RATINGS.map((star) => (
                                <Star
                                    key={star}
                                    size={13}
                                    strokeWidth={1.6}
                                    aria-hidden="true"
                                    className="fill-[#FFC107] text-[#FFC107]"
                                />
                            ))}
                            <span className="ml-1 text-[11px] font-extrabold text-amber-900">
                                5.0
                            </span>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-800">
                            <BadgeCheck
                                size={13}
                                aria-hidden="true"
                                className="shrink-0 text-[#128C7E]"
                            />
                            <span>Verified Journey</span>
                        </span>
                    </div>

                    <h3 className="mt-3 text-[16px] font-extrabold leading-snug text-[#0F2942] sm:text-[17px]">
                        Successful Knee Replacement
                    </h3>

                    <div className="relative mt-1.5">
                        <Quote
                            size={18}
                            aria-hidden="true"
                            className="mb-1 text-[#128C7E]/30"
                        />
                        <p className="text-[13px] leading-[1.6] text-slate-600 sm:text-[13.5px]">
                            “Excellent coordination by Veramed. My surgery at Medanta
                            was very smooth. From airport pickup to post-surgery
                            recovery, the team supported me at every step.”
                        </p>
                    </div>

                    {/* Patient Origin & Hospital Metadata */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-600">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[#0F2942]">
                            <span aria-hidden="true" className="text-[13px] leading-none">
                                🇺🇿
                            </span>
                            <span>Uzbekistan</span>
                        </span>

                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF7F6] px-2.5 py-1 text-[#0E6B60]">
                            <span>Knee Replacement</span>
                        </span>

                        <span className="inline-flex items-center gap-1 text-slate-500">
                            <Building2 size={12} aria-hidden="true" className="shrink-0" />
                            <span>Medanta – The Medicity</span>
                        </span>
                    </div>
                </div>
            </article>
        );
    }
);

export default FeaturedVideoReview;
