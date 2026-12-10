import { memo } from "react";

import {
    ArrowRight,
    Check,
    MessageCircle,
} from "lucide-react";

import type { TreatmentItem } from "@/store/treatmentStore";

interface SubTreatmentEstimateCardProps {
    treatment: Pick<TreatmentItem, "title">;
    onConsult: () => void;
    onWhatsApp: (customMessage?: string) => void;
}

const ESTIMATE_BENEFITS = [
    "Written doctor opinion within 24 hours",
    "Compare Medanta, Artemis, FMRI & Max",
    "Zero facilitation fee — pay hospital directly",
] as const;

const SubTreatmentEstimateCard = memo(
    function SubTreatmentEstimateCard({
        treatment,
        onConsult,
        onWhatsApp,
    }: SubTreatmentEstimateCardProps) {

        return (
            <section className="w-full overflow-hidden border-y border-slate-200 bg-white sm:rounded-2xl sm:border sm:shadow-sm">

                {/* Card Header */}
                <div className="bg-gradient-to-r from-[#C81018] to-[#9E0B12] px-4 py-3.5 text-white sm:px-5">

                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-rose-100">

                        Free Second Opinion

                    </span>

                    <h2 className="mt-0.5 font-serif text-lg font-bold leading-snug">

                        Compare Hospital Quotes

                    </h2>

                </div>

                {/* Card Body */}
                <div className="space-y-4 px-3.5 py-5 sm:p-5">

                    {/* Description */}
                    <p className="text-xs leading-relaxed text-slate-600">

                        Share your medical reports to receive
                        written treatment plans and transparent
                        cost estimates for{" "}

                        <strong className="text-slate-900">
                            {treatment.title}
                        </strong>{" "}

                        from India’s accredited hospitals.

                    </p>

                    {/* Benefits */}
                    <ul className="space-y-2 text-xs text-slate-700">

                        {ESTIMATE_BENEFITS.map((benefit) => (

                            <li
                                key={benefit}
                                className="flex items-start gap-2"
                            >

                                <Check
                                    aria-hidden="true"
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#128C7E]"
                                />

                                <span>{benefit}</span>

                            </li>

                        ))}

                    </ul>

                    {/* Action Buttons */}
                    <div className="space-y-2 pt-1">

                        {/* Request Estimate */}
                        <button
                            type="button"
                            onClick={onConsult}
                            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#C81018] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#AE0D14] active:scale-[0.98]"
                        >

                            <span>Request Cost Estimate</span>

                            <ArrowRight
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                            />

                        </button>

                        {/* WhatsApp Consultation */}
                        <button
                            type="button"
                            onClick={() => onWhatsApp()}
                            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F7F9FA] px-4 py-2.5 text-xs font-bold text-slate-900 transition-colors hover:bg-emerald-50/50 active:scale-[0.98]"
                        >

                            <MessageCircle
                                aria-hidden="true"
                                className="h-4 w-4 text-[#128C7E]"
                            />

                            <span>WhatsApp Care Desk</span>

                        </button>

                    </div>

                </div>

            </section>
        );
    }
);

export default SubTreatmentEstimateCard;