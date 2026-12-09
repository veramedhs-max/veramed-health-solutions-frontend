// import { Layers } from "lucide-react";

// import type { TreatmentItem } from "@/store/treatmentStore";

// import SubTreatmentCard from "./SubTreatmentCard";

// interface SubTreatmentsSectionProps {
//     treatment: TreatmentItem;
//     subTreatments: TreatmentItem[];
// }

// const SubTreatmentsSection = ({
//     treatment,
//     subTreatments,
// }: SubTreatmentsSectionProps) => {

//     if (!subTreatments.length) return null;

//     return (
//         <section
//             id="sub-treatments"
//             className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6 scroll-mt-24"
//         >

//             {/* Section Header */}

//             <div className="flex flex-wrap items-center justify-between gap-2 mb-4">

//                 <div className="flex items-center gap-2.5">

//                     <span className="w-1 h-5 rounded-full bg-[#C81018]" />

//                     <div>

//                         <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">

//                             Specialized Sub-Treatments

//                         </h2>

//                         <p className="text-xs text-slate-500">

//                             Explore dedicated procedures under{" "}
//                             {treatment.title}

//                         </p>

//                     </div>

//                 </div>

//                 {/* Sub-Treatment Count */}

//                 <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[11px] font-bold text-[#C81018]">

//                     <Layers className="w-3 h-3" />

//                     <span>

//                         {subTreatments.length}{" "}

//                         {subTreatments.length === 1
//                             ? "Sub-Treatment"
//                             : "Sub-Treatments"}

//                     </span>

//                 </span>

//             </div>

//             {/* Sub-Treatment Cards Grid */}

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

//                 {subTreatments.map((subTreatment, index) => (

//                     <SubTreatmentCard
//                         key={subTreatment._id}
//                         subTreatment={subTreatment}
//                         parentSlug={treatment.slug}
//                         index={index}
//                     />

//                 ))}

//             </div>

//         </section>
//     );
// };

// export default SubTreatmentsSection;


import { useMemo, useState } from "react";
import { Layers, Search, X, Stethoscope, ArrowRight } from "lucide-react";
import type { TreatmentItem } from "@/store/treatmentStore";
import SubTreatmentCard from "./SubTreatmentCard";

interface SubTreatmentsSectionProps {
    treatment: TreatmentItem;
    subTreatments: TreatmentItem[];
    /** Optional callback for the "Get Free Medical Opinion" CTA button */
    onRequestOpinion?: () => void;
    /** Optional custom SEO intro text override */
    seoDescription?: string;
}

const SubTreatmentsSection = ({
    treatment,
    subTreatments,
    onRequestOpinion,
    seoDescription,
}: SubTreatmentsSectionProps) => {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredSubTreatments = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return subTreatments;

        return subTreatments.filter(
            (item) =>
                item.title.toLowerCase().includes(q) ||
                item.shortDescription?.toLowerCase().includes(q)
        );
    }, [subTreatments, searchQuery]);

    if (!subTreatments.length) return null;

    const showSearch = subTreatments.length >= 4;

    return (
        <section
            id="sub-treatments"
            aria-labelledby="sub-treatments-heading"
            className="w-full bg-white border-y border-slate-200/90 px-3.5 py-5 sm:rounded-2xl sm:border sm:shadow-sm sm:p-6 scroll-mt-24"
        >
            {/* Top SEO Header */}
            <div className="flex flex-col gap-4 mb-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C81018] mb-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C81018]" />
                            <span>Specialized Procedures</span>
                        </div>

                        <h2
                            id="sub-treatments-heading"
                            className="font-serif text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug"
                        >
                            {treatment.title} Procedures &amp; Sub-Treatments
                        </h2>

                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                            {seoDescription ||
                                `Explore specialized ${treatment.title.toLowerCase()} procedures, estimated treatment costs, hospital stay, and recovery timelines with top specialists.`}
                        </p>
                    </div>

                    {/* Count Pill */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-700 shrink-0">
                        <Layers className="w-3.5 h-3.5 text-[#C81018]" />
                        <span>
                            {subTreatments.length}{" "}
                            {subTreatments.length === 1 ? "Procedure" : "Procedures"}
                        </span>
                    </span>
                </div>

                {/* Search & Quick CTA Row (Reference-inspired) */}
                {(showSearch || onRequestOpinion) && (
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                        {showSearch && (
                            <div className="relative flex-1">
                                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder={`Search ${treatment.title.toLowerCase()} procedures...`}
                                    aria-label={`Search ${treatment.title} sub-treatments`}
                                    className="w-full rounded-xl bg-white border border-slate-200/90 pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:outline-none focus:border-[#C81018] focus:ring-2 focus:ring-[#C81018]/15 transition-all"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery("")}
                                        aria-label="Clear search"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>
                        )}

                        {onRequestOpinion && (
                            <button
                                type="button"
                                onClick={onRequestOpinion}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81018] hover:bg-[#A60D14] active:scale-[0.99] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:shadow transition-all cursor-pointer shrink-0"
                            >
                                <Stethoscope className="w-4 h-4" />
                                <span>Get Free Medical Opinion</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Sub-Section Label */}
            <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-sm font-bold text-slate-800 tracking-tight">
                    Explore Treatment Categories
                </h3>
                {searchQuery && (
                    <span className="text-xs text-slate-500">
                        Showing {filteredSubTreatments.length} of {subTreatments.length}
                    </span>
                )}
            </div>

            {/* Cards Grid (Semantic <ol> for SEO & numbered hierarchy) */}
            {filteredSubTreatments.length > 0 ? (
                <ol className="grid grid-cols-2 gap-3">
                    {filteredSubTreatments.map((subTreatment, index) => (
                        <li key={subTreatment._id} className="flex">
                            <SubTreatmentCard
                                subTreatment={subTreatment}
                                parentSlug={treatment.slug}
                                parentTitle={treatment.title}
                                index={index}
                            />
                        </li>
                    ))}
                </ol>
            ) : (
                <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-8 text-center">
                    <p className="text-sm font-semibold text-slate-800">
                        No procedures matched &ldquo;{searchQuery}&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        Try a different keyword or clear the filter to view all{" "}
                        {treatment.title} options.
                    </p>
                    <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                    >
                        Reset Filter
                    </button>
                </div>
            )}
        </section>
    );
};

export default SubTreatmentsSection;