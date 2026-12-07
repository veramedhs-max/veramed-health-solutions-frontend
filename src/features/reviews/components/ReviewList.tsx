import {
    lazy,
    memo,
    Suspense,
    useCallback,
    useState,
} from "react";

import {
    AlertCircle,
    MessageSquareHeart,
    RefreshCw,
} from "lucide-react";

import ReviewCard from "./ReviewCard";

import type {
    PatientReview,
} from "../reviews.types";
import type { ReviewLightboxState } from "./ReviewImageDialog";

const ReviewImageDialog = lazy(() => import("./ReviewImageDialog"));

interface ReviewListProps {
    reviews: readonly PatientReview[];
    isLoading: boolean;
    error: string;
    onRetry: () => void | Promise<void>;
}

const ReviewCardSkeleton = () => (
    <div
        aria-hidden="true"
        className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:p-5"
    >
        <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-full bg-slate-200" />
                <div className="space-y-1.5">
                    <div className="h-3.5 w-32 rounded bg-slate-200" />
                    <div className="h-2.5 w-24 rounded bg-slate-100" />
                </div>
            </div>
            <div className="h-6 w-20 rounded-full bg-slate-100" />
        </div>

        <div className="mt-3 space-y-2 rounded-xl bg-slate-50 p-3.5">
            <div className="h-3 w-full rounded bg-slate-200/80" />
            <div className="h-3 w-5/6 rounded bg-slate-200/80" />
        </div>

        <div className="mt-3 flex gap-1.5">
            <div className="h-5 w-24 rounded-full bg-slate-100" />
            <div className="h-5 w-20 rounded-full bg-slate-100" />
        </div>
    </div>
);

const ReviewList = memo(function ReviewList({
    reviews,
    isLoading,
    error,
    onRetry,
}: ReviewListProps) {
    const hasReviews = reviews.length > 0;
    const [activeLightbox, setActiveLightbox] =
        useState<ReviewLightboxState | null>(null);

    const handleImageSelect = useCallback(
        (
            images: readonly string[],
            initialIndex: number,
            caption: string
        ) => {
            setActiveLightbox({ images, initialIndex, caption });
        },
        []
    );

    const handleCloseLightbox = useCallback(() => {
        setActiveLightbox(null);
    }, []);

    return (
        <div
            className="space-y-3.5"
            aria-busy={isLoading}
        >
            {/* Loading Skeletons */}
            {isLoading && !hasReviews && (
                <div role="status" aria-label="Loading patient reviews" className="space-y-3">
                    <ReviewCardSkeleton />
                    <ReviewCardSkeleton />
                </div>
            )}

            {/* Error State */}
            {!isLoading && error && !hasReviews && (
                <div
                    role="alert"
                    className="rounded-2xl border border-red-200/80 bg-white p-5 text-center shadow-2xs"
                >
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-[#D71920]">
                        <AlertCircle size={18} aria-hidden="true" />
                    </div>

                    <p className="mt-2 break-words text-[12.5px] font-medium text-slate-700">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            void onRetry();
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/70 px-4 py-1.5 text-xs font-bold text-[#D71920] transition-colors hover:bg-red-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                    >
                        <RefreshCw size={13} aria-hidden="true" />
                        <span>Try Again</span>
                    </button>
                </div>
            )}

            {/* Warm Community Invite when Empty */}
            {!isLoading && !error && !hasReviews && (
                <div
                    role="status"
                    className="flex items-center gap-3.5 rounded-2xl border border-dashed border-slate-300/90 bg-white/90 p-4 text-left"
                >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF7F6] text-[#128C7E]">
                        <MessageSquareHeart size={20} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-[13px] font-bold text-[#0F2942]">
                            Share the First Written Community Review
                        </p>
                        <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-500">
                            Recently traveled with Veramed? Submit your experience in the
                            form to guide future international patients.
                        </p>
                    </div>
                </div>
            )}

            {/* Approved Patient Reviews */}
            {hasReviews && (
                <div className="space-y-3.5">
                    <div className="flex items-center justify-between px-0.5">
                        <span className="text-[11.5px] font-bold uppercase tracking-wider text-slate-500">
                            Community Reviews ({reviews.length})
                        </span>
                    </div>

                    {reviews.map((review) => (
                        <ReviewCard
                            key={review._id}
                            review={review}
                            onImageSelect={handleImageSelect}
                        />
                    ))}
                </div>
            )}

            {activeLightbox && (
                <Suspense fallback={null}>
                    <ReviewImageDialog
                        lightbox={activeLightbox}
                        onClose={handleCloseLightbox}
                    />
                </Suspense>
            )}
        </div>
    );
});

export default ReviewList;
