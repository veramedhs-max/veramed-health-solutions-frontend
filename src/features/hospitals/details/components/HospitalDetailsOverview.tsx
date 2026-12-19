import { memo, useMemo } from "react";
import {
    BedDouble,
    Building2,
    Calendar,
    ChevronDown,
    Globe2,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

import { HOSPITAL_DETAILS_OVERVIEW } from "../hospitalDetails.constants";
import {
    extractHospitalHighlights,
    type HospitalOverviewHighlight,
} from "../hospitalDetails.utils";

interface HospitalDetailsOverviewProps {
    hospitalName: string;
    overviewText: string;
    fullOverview?: string;
    isOverviewExpanded: boolean;
    canExpandOverview: boolean;
    onToggleOverview: () => void;
}

const HIGHLIGHT_STYLES: Record<
    HospitalOverviewHighlight["tone"],
    string
> = {
    navy: "border-slate-200/90 bg-[#F4F7FA] text-[#0F2942]",
    teal: "border-[#128C7E]/20 bg-[#EDF7F6] text-[#0E6B60]",
    emerald: "border-emerald-200/80 bg-emerald-50/90 text-emerald-800",
    crimson: "border-rose-200/80 bg-rose-50/80 text-[#A80D14]",
};

function renderHighlightIcon(id: string) {
    switch (id) {
        case "established":
            return <Calendar size={12.5} className="shrink-0 opacity-80" aria-hidden="true" />;
        case "beds":
            return <BedDouble size={13} className="shrink-0 opacity-85" aria-hidden="true" />;
        case "accreditation":
            return <ShieldCheck size={13} className="shrink-0 text-emerald-600" aria-hidden="true" />;
        case "robotic":
            return <Sparkles size={12.5} className="shrink-0 text-[#C81018]" aria-hidden="true" />;
        case "intl-desk":
            return <Globe2 size={12.5} className="shrink-0 text-[#128C7E]" aria-hidden="true" />;
        default:
            return null;
    }
}

const HospitalDetailsOverview = memo(function HospitalDetailsOverview({
    hospitalName,
    overviewText,
    fullOverview,
    isOverviewExpanded,
    canExpandOverview,
    onToggleOverview,
}: HospitalDetailsOverviewProps) {
    const paragraphs = useMemo(
        () =>
            overviewText
                .split(/\n{2,}/)
                .map((p) => p.trim())
                .filter(Boolean),
        [overviewText],
    );

    const highlights = useMemo(
        () => extractHospitalHighlights(fullOverview ?? overviewText),
        [fullOverview, overviewText],
    );

    if (paragraphs.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="hospital-overview-heading"
            className="overflow-hidden border-y border-slate-200/80 bg-white sm:rounded-2xl sm:border sm:shadow-[0_8px_26px_-18px_rgba(15,41,66,0.16)]"
        >
            <div className="px-4 py-5 sm:p-6 md:p-7">
                {/* Section Header */}
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#128C7E]/15 bg-[#EDF7F6] text-[#128C7E] sm:h-11 sm:w-11">
                        <Building2 size={19} strokeWidth={1.9} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#128C7E] sm:text-[10.5px]">
                            Hospital Overview
                        </p>
                        <h2
                            id="hospital-overview-heading"
                            className="font-display mt-0.5 text-[18px] font-bold leading-snug tracking-[-0.015em] text-[#0F2942] sm:text-[21px] md:text-[23px]"
                        >
                            {HOSPITAL_DETAILS_OVERVIEW.TITLE_PREFIX}{" "}
                            {hospitalName}
                        </h2>
                    </div>
                </div>

                {/* Auto-Extracted Scannable Highlights */}
                {highlights.length > 0 && (
                    <ul
                        aria-label={`Key highlights of ${hospitalName}`}
                        className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2"
                    >
                        {highlights.map((item) => (
                            <li
                                key={item.id}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold leading-none sm:px-3 sm:py-1.5 sm:text-[11.5px] ${HIGHLIGHT_STYLES[item.tone]}`}
                            >
                                {renderHighlightIcon(item.id)}
                                <span>{item.label}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {/* Readable Multi-Paragraph Overview */}
                <div
                    id="hospital-overview-content"
                    className="relative mt-4 border-t border-slate-100 pt-4 sm:mt-5 sm:pt-5"
                >
                    <div className="max-w-[74ch] space-y-3 sm:space-y-3.5">
                        {paragraphs.map((paragraph, index) => (
                            <p
                                key={index}
                                className="break-words text-[13.5px] leading-[1.75] text-slate-600 sm:text-[14.5px] md:text-[15px] md:leading-[1.8]"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    {/* Soft fade invitation when collapsed */}
                    {canExpandOverview && !isOverviewExpanded && (
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/75 to-transparent"
                        />
                    )}
                </div>

                {/* Expand / Collapse Pill Button */}
                {canExpandOverview && (
                    <div className="mt-3.5 sm:mt-4">
                        <button
                            type="button"
                            onClick={onToggleOverview}
                            aria-expanded={isOverviewExpanded}
                            aria-controls="hospital-overview-content"
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-slate-200/90 bg-[#F8FAFC] px-4 py-2 text-[12.5px] font-bold text-[#0F2942] transition-colors hover:border-[#C81018]/30 hover:bg-[#FFF5F5] hover:text-[#C81018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81018] active:scale-[0.98]"
                        >
                            <span>
                                {isOverviewExpanded
                                    ? HOSPITAL_DETAILS_OVERVIEW.READ_LESS
                                    : HOSPITAL_DETAILS_OVERVIEW.READ_MORE}
                            </span>

                            <ChevronDown
                                size={15}
                                className={`transition-transform duration-200 ${
                                    isOverviewExpanded ? "rotate-180" : ""
                                }`}
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
});

export default HospitalDetailsOverview;
