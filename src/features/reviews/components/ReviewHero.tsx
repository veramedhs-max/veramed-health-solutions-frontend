import { memo } from "react";

import {
    Globe,
    HeartHandshake,
    ShieldCheck,
    Star,
} from "lucide-react";

import {
    REVIEW_ASSETS,
} from "../review.constants";

const ReviewHero = memo(function ReviewHero() {
    return (
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-white to-[#F2F7F7]">
            <div className="relative z-10 mx-auto max-w-6xl px-3.5 pt-3 pb-12 sm:px-6 md:pt-7 md:pb-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">

                {/* Hero Image */}
                <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow-[0_14px_34px_-10px_rgba(15,41,66,0.2)] ring-1 ring-slate-200/80 lg:order-2 lg:col-span-6">
                    <img
                        src={REVIEW_ASSETS.HERO_IMAGE}
                        alt="Smiling international patient after receiving healthcare coordination in India"
                        className="aspect-[16/10] w-full object-cover object-[50%_18%] sm:aspect-[16/9]"
                        fetchPriority="high"
                        loading="eager"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#081524]/65 via-[#081524]/20 to-transparent"
                    />

                    <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F2942]/80 px-3 py-1 text-[10.5px] font-semibold text-white backdrop-blur-xs">
                        <ShieldCheck
                            size={13}
                            aria-hidden="true"
                            className="shrink-0 text-emerald-400"
                        />
                        <span>Verified International Patient Care</span>
                    </div>
                </div>

                {/* Hero Content */}
                <div className="pt-4 text-center lg:order-1 lg:col-span-6 lg:pt-0 lg:text-left">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#128C7E]/20 bg-[#EDF7F6] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0E6B60]">
                        <HeartHandshake
                            size={13}
                            aria-hidden="true"
                            className="shrink-0 text-[#C81018]"
                        />
                        <span>Global Patient Voices</span>
                    </div>

                    <h1 className="mt-2.5 text-[clamp(24px,6vw,38px)] font-extrabold leading-[1.15] tracking-tight text-[#0F2942]">
                        Patient Stories &{" "}
                        <span className="relative inline-block text-[#C81018]">
                            Reviews
                            <span
                                aria-hidden="true"
                                className="absolute -bottom-0.5 left-0 h-[3px] w-full rounded-full bg-[#C81018]/25"
                            />
                        </span>
                    </h1>

                    <p className="mx-auto mt-2.5 max-w-lg text-[13px] font-medium leading-[1.55] text-slate-600 sm:text-[14.5px] lg:mx-0">
                        Authentic experiences shared by international patients and
                        families who received world-class medical treatment in India
                        with Veramed Health Solutions.
                    </p>

                    {/* Trust Statistics Strip */}
                    <div className="mx-auto mt-4 grid max-w-xs grid-cols-2 divide-x divide-slate-200/90 rounded-2xl border border-slate-200/90 bg-white px-2 py-2.5 shadow-[0_6px_20px_-6px_rgba(15,41,66,0.08)] lg:mx-0">
                        <div className="flex flex-col items-center justify-center px-2">
                            <div className="flex items-center gap-1">
                                <Star
                                    size={15}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                    className="fill-[#FFC107] text-[#FFC107]"
                                />
                                <span className="text-[15px] font-extrabold leading-none text-[#0F2942] sm:text-[16px]">
                                    4.9/5
                                </span>
                            </div>
                            <span className="mt-1 text-[10px] font-medium text-slate-500">
                                Patient Rating
                            </span>
                        </div>

                        <div className="flex flex-col items-center justify-center px-2">
                            <div className="flex items-center gap-1">
                                <Globe
                                    size={15}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                    className="text-[#C81018]"
                                />
                                <span className="text-[15px] font-extrabold leading-none text-[#0F2942] sm:text-[16px]">
                                    40+
                                </span>
                            </div>
                            <span className="mt-1 text-[10px] font-medium text-slate-500">
                                Countries
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Curved Design */}
            <svg
                viewBox="0 0 400 65"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 z-20 h-[34px] w-full sm:h-[44px]"
            >
                <path
                    d="M150 48 C230 15 306 90 400 0 L400 65 L150 65 Z"
                    fill="#E50914"
                />
                <path
                    d="M0 57 C100 10 190 75 280 55 C340 55 380 44 400 30 L400 65 L0 65 Z"
                    fill="#F4F7F8"
                />
                <path
                    d="M0 58 C65 12 140 55 215 65"
                    fill="none"
                    stroke="#008F91"
                    strokeWidth="3"
                />
            </svg>
        </section>
    );
});

export default ReviewHero;
