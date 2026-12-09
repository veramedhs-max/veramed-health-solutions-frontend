import { Link, useNavigate } from "react-router-dom";

import {
    ArrowLeft,
    CalendarCheck,
    Globe2,
    MessageCircle,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

import type { TreatmentItem } from "@/store/treatmentStore";

import treatmentFallbackImg from "@/assets/serviceSection.jpeg";

interface TreatmentHeroProps {
    treatment: TreatmentItem;
    onConsult: () => void;
    onWhatsApp: (customMessage?: string) => void;
}

const TreatmentHero = ({
    treatment,
    onConsult,
    onWhatsApp,
}: TreatmentHeroProps) => {
    const navigate = useNavigate();

    const handleBack = () => {
        const historyIdx = (
            window.history.state as { idx?: number } | null
        )?.idx;

        if (typeof historyIdx === "number" && historyIdx > 0) {
            navigate(-1);
        } else {
            navigate("/treatments");
        }
    };

    return (
        <section className="relative overflow-hidden bg-white border-b border-slate-200/90">

            {/* Background Ambient Tint */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-rose-100/50 blur-3xl" />

                <div className="absolute -bottom-24 -left-20 w-64 h-64 rounded-full bg-slate-100/80 blur-3xl" />
            </div>

            <div className="relative max-w-6xl mx-auto px-3.5 sm:px-6 pt-4 pb-6 sm:pt-6 sm:pb-8">

                {/* Breadcrumb & Accreditation */}

                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4 sm:mb-6">

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleBack}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F7FA] hover:bg-slate-200/70 active:scale-95 border border-slate-200 text-xs font-bold text-slate-900 transition-all cursor-pointer"
                        >
                            <ArrowLeft className="w-3.5 h-3.5 text-[#C81018]" />
                            <span>Back</span>
                        </button>

                        {/* <Link
                            to="/treatments"
                            className="inline-flex items-center px-3 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 transition-colors"
                        >
                            <span>All Treatments</span>
                        </Link> */}
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-800">

                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />

                        <span>JCI &amp; NABH Accredited</span>

                    </span>

                </div>

                {/* Hero Content Grid */}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">

                    {/* Treatment Image */}

                    <div className="lg:col-span-5 lg:order-2">

                        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-[0_14px_30px_-12px_rgba(15,23,42,0.18)]">

                            <img
                                src={treatment.image || treatmentFallbackImg}
                                alt={treatment.title}
                                onError={(e) => {
                                    if (
                                        e.currentTarget.src !==
                                        new URL(
                                            treatmentFallbackImg,
                                            window.location.href
                                        ).href
                                    ) {
                                        e.currentTarget.src =
                                            treatmentFallbackImg;
                                    }
                                }}
                                className="w-full h-full object-cover"
                            />

                            {/* Image Gradient Overlay */}

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 to-transparent"
                            />

                            {/* Image Badges */}

                            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">

                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[10.5px] font-bold shadow-sm">

                                    <Globe2 className="w-3 h-3 text-[#C81018]" />

                                    <span>15+ Countries Served</span>

                                </span>

                                <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[10.5px] font-semibold text-white">

                                    24/7 Care Desk

                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Hero Text Content */}

                    <div className="lg:col-span-7 lg:order-1">

                        {/* Treatment Category */}

                        {treatment.category && (

                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[10.5px] font-bold uppercase tracking-wider text-[#C81018] mb-2.5">

                                <Sparkles className="w-3 h-3 text-[#C81018]" />

                                <span>{treatment.category}</span>

                            </div>

                        )}

                        {/* Treatment Title */}

                        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900 leading-[1.18] tracking-tight">

                            {treatment.title}

                        </h1>

                        {/* Treatment Description */}

                        <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">

                            {treatment.shortDescription}

                        </p>

                        {/* Consultation Actions */}

                        <div className="mt-5 flex flex-col sm:flex-row gap-2.5 sm:gap-3">

                            <button
                                type="button"
                                onClick={onConsult}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#D9141C] to-[#B00A11] hover:brightness-105 text-white text-xs sm:text-sm font-bold shadow-[0_8px_20px_-6px_rgba(200,16,24,0.48)] active:scale-[0.98] transition-all"
                            >

                                <CalendarCheck className="w-4 h-4 shrink-0" />

                                <span>Book a Free Consultation</span>

                            </button>

                            <button
                                type="button"
                                onClick={() => onWhatsApp()}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-emerald-50/50 border border-slate-300 text-slate-900 text-xs sm:text-sm font-bold shadow-sm active:scale-[0.98] transition-all"
                            >

                                <MessageCircle className="w-4 h-4 text-[#128C7E] shrink-0" />

                                <span>WhatsApp Free Opinion</span>

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default TreatmentHero;