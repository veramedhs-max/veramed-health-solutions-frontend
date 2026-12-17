import { memo, useCallback, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    AlertCircle,
    ArrowRight,
    ArrowUpRight,
    Building2,
    RefreshCw,
} from "lucide-react";

import { HOSPITAL_ROUTES } from "../hospital.constants";
import { useFeaturedHospitals } from "../hooks/useFeaturedHospitals";
import FeaturedHospitalCard from "./FeaturedHospitalCard";
import FeaturedHospitalSkeleton from "./FeaturedHospitalSkeleton";

const FeaturedHospitalsSection = memo(function FeaturedHospitalsSection() {
    const { hospitals, isLoading, error, refetch } = useFeaturedHospitals();
    const scrollTrackRef = useRef<HTMLDivElement | null>(null);
    const [activeSlideIndex, setActiveSlideIndex] = useState(0);

    const hasMultiple = hospitals.length > 1;

    const handleScroll = useCallback(() => {
        const track = scrollTrackRef.current;
        if (!track || hospitals.length <= 1) return;

        const firstCard = track.firstElementChild as HTMLElement | null;
        if (!firstCard) return;

        const cardStep = firstCard.offsetWidth + 14; // card width + gap-3.5 (14px)
        if (cardStep <= 0) return;

        const nextIndex = Math.min(
            hospitals.length - 1,
            Math.max(0, Math.round(track.scrollLeft / cardStep))
        );
        setActiveSlideIndex(nextIndex);
    }, [hospitals.length]);

    const scrollToCard = useCallback((index: number) => {
        const track = scrollTrackRef.current;
        if (!track) return;

        const targetCard = track.children[index] as HTMLElement | undefined;
        if (!targetCard) return;

        track.scrollTo({
            left: targetCard.offsetLeft - track.offsetLeft,
            behavior: "smooth",
        });
        setActiveSlideIndex(index);
    }, []);

    return (
        <section
            id="hospitals"
            aria-labelledby="mobile-featured-hospitals-heading"
            className="w-full border-t border-slate-200/80 bg-[#F8FAFC] px-3.5 py-7 font-sans text-slate-900 select-none"
        >
            {/* Section Header */}
            <div className="mb-4 flex items-end justify-between gap-2">
                <div>
                    <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 shadow-2xs">
                        <Building2
                            aria-hidden="true"
                            className="h-3 w-3 text-[#C81018]"
                        />
                        <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#16324F]">
                            Accredited Partner Network
                        </span>
                    </div>

                    <h2
                        id="mobile-featured-hospitals-heading"
                        className="text-[22px] font-bold leading-[1.2] tracking-tight text-[#0F2942]"
                    >
                        Featured{" "}
                        <span className="text-[#C81018]">Hospitals</span>{" "}
                        <span className="text-[#128C7E]">in India</span>
                    </h2>

                    <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                        JCI &amp; NABH accredited multi-specialty centers for
                        international patients.
                    </p>
                </div>

                <Link
                    to={HOSPITAL_ROUTES.ALL_HOSPITALS}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-[#16324F] shadow-2xs transition-all active:scale-95"
                >
                    <span>View All</span>
                    <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#C81018]"
                    />
                </Link>
            </div>

            {/* Content Area: Loading / Error / Empty / Cards */}
            {isLoading && hospitals.length === 0 ? (
                <FeaturedHospitalSkeleton />
            ) : error && hospitals.length === 0 ? (
                <div
                    role="alert"
                    className="rounded-2xl border border-red-200/80 bg-white p-5 text-center shadow-2xs"
                >
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-[#C81018]">
                        <AlertCircle aria-hidden="true" className="h-4 w-4" />
                    </div>
                    <p className="mt-2 text-xs font-medium text-slate-700">
                        {error}
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            void refetch();
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white transition-transform active:scale-95"
                    >
                        <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Retry</span>
                    </button>
                </div>
            ) : hospitals.length === 0 ? (
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 text-center shadow-2xs">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF7F6] text-[#128C7E]">
                        <Building2 aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <p className="mt-2.5 text-[13px] font-bold text-[#0F2942]">
                        Partner Hospitals Directory
                    </p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">
                        Featured accredited partner hospitals will appear here
                        once published.
                    </p>
                </div>
            ) : (
                <>
                    <div
                        ref={scrollTrackRef}
                        onScroll={handleScroll}
                        className={
                            hasMultiple
                                ? "-mx-3.5 flex snap-x snap-mandatory scroll-px-3.5 gap-3.5 overflow-x-auto px-3.5 pb-1 no-scrollbar"
                                : "w-full"
                        }
                    >
                        {hospitals.map((hospital, idx) => (
                            <FeaturedHospitalCard
                                key={hospital.id}
                                hospital={hospital}
                                isSingleCard={!hasMultiple}
                                isPriority={idx < 2}
                            />
                        ))}
                    </div>

                    {/* Pagination Dots + Counter when Multiple Cards Exist */}
                    {hasMultiple && (
                        <div className="mt-3.5 flex items-center justify-between px-0.5">
                            <div
                                role="tablist"
                                aria-label="Featured hospital cards"
                                className="flex items-center gap-1.5"
                            >
                                {hospitals.map((hospital, idx) => {
                                    const isActive = idx === activeSlideIndex;
                                    return (
                                        <button
                                            key={`${hospital.id}-dot`}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            aria-label={`Show ${hospital.name}`}
                                            onClick={() => scrollToCard(idx)}
                                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                                isActive
                                                    ? "w-6 bg-[#C81018]"
                                                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                                            }`}
                                        />
                                    );
                                })}
                            </div>

                            <span className="text-[10.5px] font-bold tabular-nums text-slate-500">
                                {String(activeSlideIndex + 1).padStart(2, "0")}{" "}
                                / {String(hospitals.length).padStart(2, "0")}
                            </span>
                        </div>
                    )}
                </>
            )}

            {/* Bottom Section CTA: View All Hospitals */}
            <div className="mt-4">
                <Link
                    to={HOSPITAL_ROUTES.ALL_HOSPITALS}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-xs font-bold tracking-wide text-white shadow-sm transition-all hover:bg-[#0F786C] active:scale-[0.99]"
                >
                    <span>View All Hospitals</span>
                    <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-cyan-200"
                    />
                </Link>
            </div>
        </section>
    );
});

export default FeaturedHospitalsSection;
