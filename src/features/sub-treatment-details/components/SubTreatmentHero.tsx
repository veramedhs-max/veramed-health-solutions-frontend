import { memo, useState } from "react";
import {
    ArrowLeft,
    CalendarCheck,
    ChevronDown,
    ChevronUp,
    MessageCircle,
    ShieldCheck,
} from "lucide-react";

import type { SubTreatmentHeroProps } from "../SubTreatment.types";
import SubTreatmentBreadcrumb from "./SubTreatmentBreadcrumb";
import SubTreatmentHeroImage from "./SubTreatmentHeroImage";

const SubTreatmentHero = memo(function SubTreatmentHero({
    treatment,
    heroImageSrc,
    rootParentInfo,
    midSubParentInfo,
    isChildLevel,
    onBack,
    onConsult,
    onWhatsApp,
}: SubTreatmentHeroProps) {
    // Keeps long SEO copy in the DOM for crawlers while preventing mobile clutter
    const [isSeoExpanded, setIsSeoExpanded] = useState(false);

    // Fallback or prop-driven SEO overview text
    const seoOverviewText =
        treatment.seoDescription ||
        treatment.longDescription ||
        "Surgical oncology is a specialised branch of cancer treatment involving the surgical removal of cancerous tumours and affected tissues. India offers different cancer surgery options, including open surgery, laparoscopic surgery, minimally invasive procedures and robotic-assisted cancer surgery. Experienced surgical oncologists evaluate the cancer type, stage, tumour location and patient's overall condition before recommending an appropriate surgical treatment.";

    return (
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-white text-slate-900">
            {/* Top accent border */}
            <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-[#C81018] via-[#E11D27] to-[#128C7E]"
            />

            {/* Subtle light ambient accents */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-rose-100/50 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 -left-20 h-64 w-64 rounded-full bg-teal-50/70 blur-3xl"
            />

            {/* Hero container */}
            <div className="relative mx-auto max-w-6xl px-3.5 pb-10 pt-3 sm:px-6 sm:pb-12 sm:pt-5">

                {/* ROW 1: Back Button + JCI & NABH Tag on the same line */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
                    >
                        <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 text-slate-500" />
                        <span>Back</span>
                    </button>

                    <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-800 shadow-2xs">
                        <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>JCI &amp; NABH Centers</span>
                    </div>
                </div>

                {/* ROW 2: Slug / Breadcrumb navigation */}
                <div className="mt-4 mb-2 border-b border-slate-100 pb-2 text-slate-600">
                    <SubTreatmentBreadcrumb
                        rootParentInfo={rootParentInfo}
                        midSubParentInfo={midSubParentInfo}
                        isChildLevel={isChildLevel}
                        onBack={onBack}
                    />
                </div>

                <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">

                    <div className="lg:col-span-7">
                        <h1 className="font-serif text-[clamp(26px,4.5vw,40px)] font-bold leading-[1.15] tracking-tight text-slate-900">
                            {treatment.title}
                        </h1>
                        {treatment.shortDescription && (
                            <p className="mt-3 max-w-xl text-sm leading-[1.68] text-slate-600 sm:text-[15.5px]">
                                {treatment.shortDescription}
                            </p>
                        )}

                        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                            <button
                                type="button"
                                onClick={onConsult}
                                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#C81018] px-3 py-2.5 text-xs font-bold whitespace-nowrap text-white shadow-[0_8px_20px_-6px_rgba(200,16,24,0.45)] transition-all hover:bg-[#AE0D14] active:scale-[0.98] sm:px-5 sm:text-[13.5px]"
                            >
                                <CalendarCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
                                <span>Get Free Quote</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => onWhatsApp()}
                                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold whitespace-nowrap text-slate-800 shadow-2xs transition-all hover:border-emerald-300 hover:bg-emerald-50/40 active:scale-[0.98] sm:px-4 sm:text-[13.5px]"
                            >
                                <MessageCircle
                                    aria-hidden="true"
                                    className="h-4 w-4 shrink-0 text-[#128C7E]"
                                />
                                <span>WhatsApp Us</span>
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Hero Image */}
                    <div className="lg:col-span-5">
                        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm">
                            <SubTreatmentHeroImage
                                imageSrc={heroImageSrc}
                                title={treatment.title}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default SubTreatmentHero;