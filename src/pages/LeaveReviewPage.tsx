import {
  lazy,
  Suspense,
  useCallback,
  useState,
} from "react";

import {
  ArrowRight,
  Images,
  Loader2,
  ShieldCheck,
  Star,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  FeaturedVideoReview,
  ReviewForm,
  ReviewHero,
  ReviewList,
  useApprovedReviews,
  type VideoStory,
} from "@/features/reviews";

const ReviewVideoDialog = lazy(
  () =>
    import(
      "@/features/reviews/components/ReviewVideoDialog"
    )
);

const ReviewsPage = () => {
  const [activeVideoStory, setActiveVideoStory] =
    useState<VideoStory | null>(null);

  const handlePlayVideo = useCallback((story: VideoStory) => {
    setActiveVideoStory(story);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setActiveVideoStory(null);
  }, []);

  const {
    reviews,
    isLoadingReviews,
    reviewsError,
    fetchApprovedReviews,
    handleReviewCreated,
  } = useApprovedReviews();

  return (
    <main className="min-h-screen w-full bg-[#F4F7F8] text-[#0F2942]">
      <ReviewHero />

      <div className="mx-auto max-w-6xl px-3.5 pt-5 pb-14 sm:px-6 md:pt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left Column: Share Your Experience Form */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <ReviewForm onReviewCreated={handleReviewCreated} />
        </div>

        {/* Right Column: What Our Patients Say */}
        <section
          aria-labelledby="patient-testimonials-heading"
          className="mt-9 space-y-4 lg:col-span-7 lg:mt-0"
        >
          {/* Editorial Section Header */}
          <div className="rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_4px_18px_-6px_rgba(15,41,66,0.06)] sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#128C7E]">
                  <ShieldCheck size={13} aria-hidden="true" className="shrink-0" />
                  <span>Verified Patient Testimonials</span>
                </div>

                <h2
                  id="patient-testimonials-heading"
                  className="mt-1 text-[21px] font-extrabold leading-tight tracking-tight text-[#0F2942] sm:text-[24px]"
                >
                  What Our Patients Say
                </h2>

                <p className="mt-1 text-[12px] leading-relaxed text-slate-500 sm:text-[13px]">
                  Real stories of recovery, hospital coordination, and
                  compassionate care across India.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200/80 bg-amber-50/80 px-3 py-1.5">
                <Star
                  size={15}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="fill-[#FFC107] text-[#FFC107]"
                />
                <span className="text-[13px] font-extrabold text-[#0F2942]">
                  4.9
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  / 5.0
                </span>
              </div>
            </div>
          </div>

          {/* Featured Video Spotlight */}
          <FeaturedVideoReview onPlay={handlePlayVideo} />

          {/* Approved Community Reviews */}
          <ReviewList
            reviews={reviews}
            isLoading={isLoadingReviews}
            error={reviewsError}
            onRetry={fetchApprovedReviews}
          />

          {/* Patient Gallery CTA Banner */}
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-gradient-to-r from-[#0F2942] to-[#163B5C] p-4 text-white shadow-[0_10px_24px_-8px_rgba(15,41,66,0.25)] sm:flex-row sm:p-5">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-300 sm:flex">
                <Images size={20} aria-hidden="true" />
              </div>

              <div>
                <p className="text-[14px] font-bold leading-snug text-white">
                  Explore 40+ Real Patient Moments
                </p>
                <p className="mt-0.5 text-[11.5px] text-slate-300">
                  See photos and journeys from families across 15+ countries.
                </p>
              </div>
            </div>

            <Link
              to="/patients-gallery"
              className="group inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-[13px] font-bold text-[#0F2942] shadow-xs transition-colors hover:bg-slate-100 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2942] sm:w-auto"
            >
              <span>View Patient Gallery</span>
              <ArrowRight
                size={16}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </section>
      </div>

      {/* Lazy-loaded Video Dialog */}
      {activeVideoStory && (
        <Suspense
          fallback={
            <div
              role="status"
              className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-[#0F2942] px-4 py-3 text-xs text-white shadow-lg"
            >
              <Loader2
                size={17}
                aria-hidden="true"
                className="animate-spin"
              />
              <span>Loading video player...</span>
            </div>
          }
        >
          <ReviewVideoDialog
            story={activeVideoStory}
            onClose={handleCloseVideo}
          />
        </Suspense>
      )}
    </main>
  );
};

export default ReviewsPage;
