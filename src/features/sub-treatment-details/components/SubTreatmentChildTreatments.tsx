import { memo } from "react";
import { ChevronRight } from "lucide-react";
import type { TreatmentItem } from "@/store/treatmentStore";

interface SubTreatmentChildTreatmentsProps {

    parentSlug: string;
    subTreatment: TreatmentItem;
    childTreatments: readonly TreatmentItem[];

}

const SubTreatmentChildTreatments = memo(
    function SubTreatmentChildTreatments({

        parentSlug,
        subTreatment,
        childTreatments,

    }: SubTreatmentChildTreatmentsProps) {

        if (!childTreatments.length) return null;

        return (

            <section className="w-full bg-white px-3.5 py-5 sm:rounded-2xl sm:border sm:border-slate-200 sm:p-6">

                {/* Section Header */}
                <div className="mb-4">

                    <h2 className="font-serif text-xl font-bold leading-tight text-[#0F2942] sm:text-[22px]">

                        Types of {subTreatment.title}

                    </h2>

                    <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">

                        Explore specialized treatment options
                        available under {subTreatment.title}.

                    </p>

                </div>


                {/* Child Treatment Cards */}
                <ul className="space-y-3">

                    {childTreatments.map((child) => (

                        <li
                            key={child._id}
                            className="rounded-xl border border-slate-200 bg-[#F6F7F9] p-3.5 sm:p-4"
                        >

                            {/* Treatment Title */}
                            <h3 className="text-[15px] font-bold leading-snug text-[#0F2942]">

                                {child.title}

                            </h3>


                            {/* Description */}
                            {/* Description */}
                            {child.shortDescription && (
                                <p className="mt-2 text-[12.5px] leading-[1.65] text-slate-600 line-clamp-2">
                                    {child.shortDescription}
                                </p>
                            )}


                            {/* Card Footer */}
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">


                                {/* Treatment Cost */}
                                <div>

                                    <span className="block text-[10px] font-medium text-slate-500">

                                        Estimated Cost

                                    </span>

                                    <span className="mt-0.5 block text-[12.5px] font-bold text-[#128C7E]">

                                        {child.costRange ||
                                            "Cost on request"}

                                    </span>

                                </div>


                                {/* Treatment Navigation */}
                                {/* <Link
                                    to={`/treatments/${parentSlug}/${subTreatment.slug}/${child.slug}`}
                                    className="inline-flex items-center gap-1 text-[12px] font-bold text-[#C81018] transition-colors hover:text-red-800"
                                >

                                    View procedures

                                    <ChevronRight
                                        size={15}
                                        aria-hidden="true"
                                    />

                                </Link> */}

                                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#C81018] transition-colors hover:text-red-800">
                                    View procedures

                                    <ChevronRight
                                        size={15}
                                        aria-hidden="true"
                                    />

                                </span>

                            </div>

                        </li>

                    ))}

                </ul>

            </section>

        );
    }
);

export default SubTreatmentChildTreatments;