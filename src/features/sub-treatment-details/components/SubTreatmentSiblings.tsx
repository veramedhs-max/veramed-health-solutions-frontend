import { memo } from "react";
import { Link } from "react-router-dom";

import {
    ArrowUpRight,
    Layers,
} from "lucide-react";

import type { TreatmentItem } from "@/store/treatmentStore";

interface SubTreatmentSiblingsProps {
    siblingTreatments: readonly TreatmentItem[];
    immediateParentTitle: string;
    immediateParentHref: string;
}

const SubTreatmentSiblings = memo(
    function SubTreatmentSiblings({
        siblingTreatments,
        immediateParentTitle,
        immediateParentHref,
    }: SubTreatmentSiblingsProps) {

        if (!siblingTreatments.length) return null;

        return (
            <article className="w-full border-y border-slate-200/90 bg-white px-3.5 py-5 sm:rounded-2xl sm:border sm:p-6 sm:shadow-xs">

                {/* Section Header */}
                <div className="mb-3.5 flex items-center justify-between gap-2">

                    <div className="flex min-w-0 items-center gap-2">

                        <Layers
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-[#C81018]"
                        />

                        <h2 className="font-serif text-lg font-bold leading-snug text-slate-900">

                            More Under {immediateParentTitle}

                        </h2>

                    </div>

                    {/* View All Treatments */}
                    <Link
                        to={immediateParentHref}
                        className="shrink-0 text-xs font-bold text-[#128C7E] hover:underline"
                    >
                        View All →
                    </Link>

                </div>

                {/* Sibling Treatments Grid */}
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

                    {siblingTreatments.map((sibling) => {

                        const siblingHref =
                            `${immediateParentHref}/${sibling.slug}`;

                        return (
                            <li
                                key={sibling._id}
                                className="min-w-0"
                            >

                                <Link
                                    to={siblingHref}
                                    className="group flex h-full items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#FAFBFB] p-3 transition-colors duration-200 hover:border-[#C81018]/50 hover:bg-white"
                                >

                                    {/* Treatment Information */}
                                    <div className="min-w-0">

                                        <h3 className="text-[13px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#C81018]">

                                            {sibling.title}

                                        </h3>

                                        {sibling.costRange && (

                                            <p className="mt-0.5 text-[11px] font-semibold text-[#128C7E]">

                                                {sibling.costRange}

                                            </p>

                                        )}

                                    </div>

                                    {/* Navigation Icon */}
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#C81018]"
                                    />

                                </Link>

                            </li>
                        );
                    })}

                </ul>

            </article>
        );
    }
);

export default SubTreatmentSiblings;