import { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface SubTreatmentParentCardProps {
    immediateParentTitle: string;
    immediateParentHref: string;
    isChildLevel: boolean;
}

const SubTreatmentParentCard = memo(
    function SubTreatmentParentCard({
        immediateParentTitle,
        immediateParentHref,
        isChildLevel,
    }: SubTreatmentParentCardProps) {

        if (!immediateParentHref) return null;

        return (
            <Link
                to={immediateParentHref}
                className="group flex w-full items-center justify-between gap-3 border-y border-slate-200 bg-white px-3.5 py-4 transition-colors duration-200 hover:border-[#C81018]/40 sm:rounded-2xl sm:border sm:p-4"
            >

                {/* Parent Treatment Information */}
                <div className="min-w-0">

                    {/* Parent Level Label */}
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">

                        {isChildLevel
                            ? "Parent Sub-Treatment"
                            : "Parent Department"}

                    </span>

                    {/* Parent Treatment Title */}
                    <span className="mt-0.5 block text-xs font-bold leading-relaxed text-slate-900 transition-colors group-hover:text-[#C81018]">

                        {immediateParentTitle}

                    </span>

                </div>

                {/* Navigation Icon */}
                <ArrowLeft
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#C81018] transition-transform duration-200 motion-safe:group-hover:-translate-x-1"
                />

            </Link>
        );
    }
);

export default SubTreatmentParentCard;