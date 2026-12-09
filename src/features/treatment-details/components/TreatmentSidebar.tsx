import {
    ShieldCheck,
    CheckCircle2,
    CalendarCheck,
    MessageCircle,
} from "lucide-react";

import {
    CONCIERGE_BENEFITS,
    DEFAULT_WHATSAPP_NUMBER,
} from "../treatment-details.constants";

import type {
    TreatmentSidebarProps,
} from "../treatment-details.types";

import {
    normalizeWhatsAppNumber,
} from "../treatment-details.utils";


const TreatmentSidebar = ({
    treatment,
    onConsult,
    onWhatsApp,
}: TreatmentSidebarProps) => {

    const whatsappNumber = normalizeWhatsAppNumber(
        treatment.whatsappNumber || DEFAULT_WHATSAPP_NUMBER
    );

    return (
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">

            <div className="w-full bg-white border-y border-slate-200 border-t-4 border-t-[#C81018] px-3.5 py-5 sm:rounded-2xl sm:border sm:p-6 sm:shadow-md">

                {/* Concierge Badge */}

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[10px] font-bold uppercase tracking-wider text-[#C81018] mb-3">

                    <ShieldCheck className="w-3.5 h-3.5 text-[#C81018]" />

                    <span>Free Concierge Evaluation</span>

                </span>

                {/* Sidebar Heading */}

                <h3 className="font-serif text-xl font-bold text-slate-900 leading-snug">

                    Get a Personalized {treatment.title} Plan

                </h3>

                {/* Sidebar Description */}

                <p className="mt-2 text-xs text-slate-600 leading-relaxed">

                    Send your latest medical reports to receive an official hospital
                    treatment quote, doctor recommendation &amp; visa letter within
                    24 hours.

                </p>

                {/* Concierge Benefits */}

                <ul className="mt-4 space-y-2 text-xs text-slate-700">

                    {CONCIERGE_BENEFITS.map((benefit) => (

                        <li
                            key={benefit}
                            className="flex items-start gap-2"
                        >

                            <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />

                            <span>{benefit}</span>

                        </li>

                    ))}

                </ul>

                {/* Consultation Actions */}

                <div className="mt-5 space-y-2.5">

                    {/* Request Treatment Estimate */}

                    <button
                        type="button"
                        onClick={onConsult}
                        className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-[#D9141C] to-[#B00A11] hover:brightness-105 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all"
                    >

                        <CalendarCheck className="w-4 h-4" />

                        <span>Request Treatment Estimate</span>

                    </button>

                    {/* WhatsApp Consultation */}

                    <button
                        type="button"
                        onClick={() => onWhatsApp()}
                        className="w-full py-3 px-4 rounded-full bg-[#F4F7FA] hover:bg-emerald-50/60 border border-slate-300 text-slate-900 text-xs font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                    >

                        <MessageCircle className="w-4 h-4 text-[#128C7E]" />

                        <span>
                            Chat on WhatsApp (+{whatsappNumber})
                        </span>

                    </button>

                </div>

            </div>

        </aside>
    );
};

export default TreatmentSidebar;