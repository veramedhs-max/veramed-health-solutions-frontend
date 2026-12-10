import { useMemo, useState } from "react";
import { Layers, Search, X } from "lucide-react";

import type { TreatmentItem } from "@/store/treatmentStore";
import SubTreatmentCard from "./SubTreatmentCard";

interface ChildTreatmentsSectionProps {
    parentSlug: string;
    subTreatment: TreatmentItem;
    childTreatments: TreatmentItem[];
    fallbackImage?: string;
}

const ChildTreatmentsSection = ({
    parentSlug,
    subTreatment,
    childTreatments,
    fallbackImage,
}: ChildTreatmentsSectionProps) => {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredChildren = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return childTreatments;

        return childTreatments.filter(
            (item) =>
                item.title.toLowerCase().includes(q) ||
                item.shortDescription?.toLowerCase().includes(q)
        );
    }, [childTreatments, searchQuery]);

    if (!childTreatments.length) return null;

    const showSearch = childTreatments.length >= 4;

    return (
        <section
            id="child-treatments"
            aria-labelledby="child-treatments-heading"
            className="w-full bg-white border-y border-slate-200/90 px-3.5 py-5 sm:rounded-2xl sm:border sm:shadow-xs sm:p-6 scroll-mt-24"
        >
            {/* Section Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                    <div className="flex items-center gap-2 mb-1.5">
                        <span
                            aria-hidden="true"
                            className="h-[2px] w-5 rounded-full bg-[#C81018]"
                        />
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
                            Dedicated Treatments
                        </span>
                    </div>

                    <h2
                        id="child-treatments-heading"
                        className="font-serif text-xl sm:text-[22px] font-bold text-slate-900 leading-snug"
                    >
                        {subTreatment.title} Treatments
                    </h2>

                    <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        Select a specific treatment below to view detailed
                        procedures, estimated costs, and specialist options.
                    </p>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/80 bg-rose-50 px-3 py-1 text-[11px] font-bold text-[#C81018] shrink-0">
                    <Layers className="w-3.5 h-3.5" />
                    <span>
                        {childTreatments.length}{" "}
                        {childTreatments.length === 1
                            ? "Treatment"
                            : "Treatments"}
                    </span>
                </span>
            </div>

            {/* Optional Filter Input when 4+ Child Treatments Exist */}
            {showSearch && (
                <div className="relative mb-4">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={`Filter ${subTreatment.title.toLowerCase()} treatments...`}
                        aria-label={`Filter ${subTreatment.title} treatments`}
                        className="w-full rounded-xl border border-slate-200/90 bg-[#F8FAFC] pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#C81018] focus:ring-2 focus:ring-[#C81018]/15 transition-all"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery("")}
                            aria-label="Clear search"
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>
            )}

            {/* Clickable 2-Column Child-Treatment Cards */}
            {filteredChildren.length > 0 ? (
                <ol className="grid grid-cols-2 gap-3">
                    {filteredChildren.map((child, idx) => (
                        <li key={child._id} className="flex">
                            <SubTreatmentCard
                                subTreatment={child}
                                parentSlug={parentSlug}
                                parentTitle={subTreatment.title}
                                fallbackImage={
                                    subTreatment.image || fallbackImage
                                }
                                customTo={`/treatments/${parentSlug}/${subTreatment.slug}/${child.slug}`}
                                index={idx}
                            />
                        </li>
                    ))}
                </ol>
            ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-6 text-center">
                    <p className="text-sm font-semibold text-slate-800">
                        No treatments matched &ldquo;{searchQuery}&rdquo;
                    </p>
                    <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="mt-2.5 inline-flex items-center rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Reset Filter
                    </button>
                </div>
            )}
        </section>
    );
};

export default ChildTreatmentsSection;
