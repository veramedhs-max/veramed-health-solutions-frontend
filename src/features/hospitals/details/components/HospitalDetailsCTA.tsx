import { memo } from "react";
import {
    ArrowRight,
    CalendarCheck,
    CheckCircle2,
    Headset,
    MessageCircle,
} from "lucide-react";

import { HOSPITAL_DETAILS_CTA } from "../hospitalDetails.constants";

interface HospitalDetailsCTAProps {
    onConsultation: () => void;
    onWhatsApp?: () => void;
}

const TRUST_POINTS = [
    "Free Treatment Estimate",
    "Visa & Travel Support",
    "Direct Hospital Billing",
] as const;

const HospitalDetailsCTA = memo(function HospitalDetailsCTA({
    onConsultation,
    onWhatsApp,
}: HospitalDetailsCTAProps) {
    const { TITLE, DESCRIPTION, BUTTON_LABEL } = HOSPITAL_DETAILS_CTA;

    return (
        <section
            aria-labelledby="hospital-cta-heading"
            className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2942] via-[#133452] to-[#0B1E30] p-5 text-white shadow-[0_18px_38px_-18px_rgba(15,41,66,0.45)] sm:p-7 md:p-9"
        >
            {/* Subtle Ambient Brand Glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 -z-10 h-64 w-64 rounded-full bg-[#C81018]/25 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-60 w-60 rounded-full bg-[#128C7E]/25 blur-3xl"
            />

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                <div className="max-w-xl">
                    {/* Eyebrow Badge */}
                    <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-cyan-200 backdrop-blur-xs">
                        <Headset size={13} aria-hidden="true" />
                        <span>International Patient Desk</span>
                    </div>

                    {/* Heading */}
                    <h2
                        id="hospital-cta-heading"
                        className="font-display text-[21px] font-bold leading-tight tracking-[-0.015em] text-white sm:text-[26px] lg:text-[30px]"
                    >
                        {TITLE}
                    </h2>

                    {/* Description */}
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-200/90 sm:text-[14px]">
                        {DESCRIPTION}
                    </p>

                    {/* Micro Trust Points */}
                    <ul className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-medium text-slate-200 sm:text-[12px]">
                        {TRUST_POINTS.map((point) => (
                            <li
                                key={point}
                                className="inline-flex items-center gap-1.5"
                            >
                                <CheckCircle2
                                    size={13.5}
                                    className="shrink-0 text-emerald-400"
                                    aria-hidden="true"
                                />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
                    <button
                        type="button"
                        onClick={onConsultation}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#C81018] px-5 py-3 text-[13.5px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(200,16,24,0.6)] transition-colors hover:bg-[#AE0D14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.98] sm:w-auto"
                    >
                        <CalendarCheck size={16} aria-hidden="true" />
                        <span className="whitespace-nowrap">{BUTTON_LABEL}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                    </button>

                    {onWhatsApp && (
                        <button
                            type="button"
                            onClick={onWhatsApp}
                            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.98] sm:w-auto"
                        >
                            <MessageCircle
                                size={16}
                                className="text-emerald-300"
                                aria-hidden="true"
                            />
                            <span className="whitespace-nowrap">WhatsApp</span>
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
});

export default HospitalDetailsCTA;
