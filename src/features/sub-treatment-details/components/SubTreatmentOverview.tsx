import { memo } from "react";

import type {
    SubTreatmentOverviewProps,
} from "../SubTreatment.types";

const SubTreatmentOverview = memo(
    function SubTreatmentOverview({
        treatment,
        immediateParentTitle,
    }: SubTreatmentOverviewProps) {

        const overview = treatment.overview?.trim();
        const shortDescription = treatment.shortDescription?.trim();

        // Do not render an empty overview section
        if (!overview && !shortDescription) {
            return null;
        }

        // Resolve overview with fallback description
        const description =
            overview ||
            `${shortDescription} Coordinated under our ${immediateParentTitle} program across India’s leading JCI & NABH accredited tertiary centers, with comprehensive pre-arrival evaluation, dedicated surgical teams, and end-to-end international patient assistance.`;

        return (
            <article className="w-full border-y border-slate-200/90 bg-white px-3.5 py-5 sm:rounded-2xl sm:border sm:p-6 sm:shadow-xs">

                {/* Section eyebrow */}
                <div className="mb-2 flex items-center gap-2">

                    <span
                        aria-hidden="true"
                        className="h-[2px] w-5 rounded-full bg-[#C81018]"
                    />

                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
                        Clinical Brief
                    </span>

                </div>

                {/* Section heading */}
                <h2 className="font-serif text-xl font-bold text-slate-900 sm:text-[22px]">
                    About {treatment.title}
                </h2>

                {/* Treatment overview */}
                <p className="mt-3 whitespace-pre-line text-[13.5px] leading-[1.78] text-slate-600 sm:text-sm">
                    {description}
                </p>

            </article>
        );
    }
);

export default SubTreatmentOverview;