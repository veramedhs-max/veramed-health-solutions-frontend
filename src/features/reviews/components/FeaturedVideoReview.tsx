import { memo, useState } from "react";

import {
    BadgeCheck,
    Building2,
    ChevronLeft,
    ChevronRight,
    Play,
    Quote,
    Star,
    Video,
} from "lucide-react";

import {
    REVIEW_LIMITS,
    REVIEW_RATINGS,
} from "../review.constants";
import { FEATURED_VIDEO_STORIES } from "../review-videos.data";

import type { VideoStory } from "../reviews.types";

interface FeaturedVideoReviewProps {
    stories?: readonly VideoStory[];
    onPlay: (story: VideoStory) => void;
}

const FeaturedVideoReview = memo(
    function FeaturedVideoReview({
        stories = FEATURED_VIDEO_STORIES,
        onPlay,
    }: FeaturedVideoReviewProps) {
        const [activeIndex, setActiveIndex] = useState(0);

        if (stories.length === 0) return null;

        const safeIndex = activeIndex < stories.length ? activeIndex : 0;
        const story = stories[safeIndex];
        const hasMultipleStories = stories.length > 1;

        const goToPrevious = () => {
            setActiveIndex((prev) =>
                (prev - 1 + stories.length) % stories.length
            );
        };

        const goToNext = () => {
            setActiveIndex((prev) => (prev + 1) % stories.length);
        };

        return (
            <article className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_28px_-8px_rgba(15,41,66,0.1)] transition-shadow duration-300 hover:shadow-[0_14px_34px_-8px_rgba(15,41,66,0.16)]">
                {/* Widescreen Video Preview Header */}
                <button
                    type="button"
                    aria-label={`Play patient testimonial video: ${story.title}`}
                    aria-haspopup="dialog"
                    onClick={() => onPlay(story)}
                    className="relative block aspect-video w-full overflow-hidden bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91] focus-visible:ring-inset"
                >
                    {story.posterUrl ? (
                        <img
                            key={story.id}
                            src={story.posterUrl}
                            alt={`${story.title} — ${story.country} patient video preview`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F2942] to-[#128C7E]">
                            <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-black/40 text-white shadow-lg">
                                <Play
                                    size={24}
                                    fill="white"
                                    aria-hidden="true"
                                    className="ml-0.5"
                                />
                            </span>
                        </div>
                    )}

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
                        <span>
                            Featured Video Story
                            {hasMultipleStories
                                ? ` (${safeIndex + 1}/${stories.length})`
                                : ""}
                        </span>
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
                            {story.specialtyBadge}
                        </span>
                    </div>
                </button>

                {/* Editorial Testimonial Content */}
                <div className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div
                            role="img"
                            aria-label={`${story.rating} out of ${REVIEW_LIMITS.MAX_RATING} stars`}
                            className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50/80 px-2.5 py-1"
                        >
                            {REVIEW_RATINGS.map((star) => (
                                <Star
                                    key={star}
                                    size={13}
                                    strokeWidth={1.6}
                                    aria-hidden="true"
                                    className={
                                        star <= story.rating
                                            ? "fill-[#FFC107] text-[#FFC107]"
                                            : "text-slate-300"
                                    }
                                />
                            ))}
                            <span className="ml-1 text-[11px] font-extrabold text-amber-900">
                                {story.rating.toFixed(1)}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-800">
                                <BadgeCheck
                                    size={13}
                                    aria-hidden="true"
                                    className="shrink-0 text-[#128C7E]"
                                />
                                <span>Verified Journey</span>
                            </span>

                            {hasMultipleStories && (
                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={goToPrevious}
                                        aria-label="Previous video story"
                                        className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F2942] transition-colors hover:bg-slate-50 active:scale-95"
                                    >
                                        <ChevronLeft size={14} aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={goToNext}
                                        aria-label="Next video story"
                                        className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F2942] transition-colors hover:bg-slate-50 active:scale-95"
                                    >
                                        <ChevronRight size={14} aria-hidden="true" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <h3 className="mt-3 text-[16px] font-extrabold leading-snug text-[#0F2942] sm:text-[17px]">
                        {story.title}
                    </h3>

                    <div className="relative mt-1.5">
                        <Quote
                            size={18}
                            aria-hidden="true"
                            className="mb-1 text-[#128C7E]/30"
                        />
                        <p className="text-[13px] leading-[1.6] text-slate-600 sm:text-[13.5px]">
                            “{story.quote}”
                        </p>
                    </div>

                    {/* Patient Origin & Hospital Metadata */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-600">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[#0F2942]">
                            {story.flag && (
                                <span aria-hidden="true" className="text-[13px] leading-none">
                                    {story.flag}
                                </span>
                            )}
                            <span>{story.country}</span>
                        </span>

                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF7F6] px-2.5 py-1 text-[#0E6B60]">
                            <span>{story.treatment}</span>
                        </span>

                        <span className="inline-flex items-center gap-1 text-slate-500">
                            <Building2 size={12} aria-hidden="true" className="shrink-0" />
                            <span>{story.hospital}</span>
                        </span>
                    </div>
                </div>
            </article>
        );
    }
);

export default FeaturedVideoReview;
