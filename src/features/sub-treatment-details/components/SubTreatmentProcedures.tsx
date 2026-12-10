import { memo } from "react";
import { Check } from "lucide-react";

interface SubTreatmentProceduresProps {
    procedures?: readonly string[];
}

const SubTreatmentProcedures = memo(
    function SubTreatmentProcedures({
        procedures,
    }: SubTreatmentProceduresProps) {

        if (!procedures?.length) return null;

        return (
            <article className="w-full overflow-hidden border-y border-slate-200/90 bg-white sm:rounded-2xl sm:border sm:shadow-xs">

                {/* Top Accent */}
                <div
                    aria-hidden="true"
                    className="h-[3px] w-full bg-[#C81018]"
                />

                <div className="px-3.5 py-5 sm:p-6">

                    {/* Section Header */}
                    <div className="flex items-end justify-between gap-2 border-b border-slate-100 pb-4">

                        <div>

                            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#128C7E]">
                                Surgical &amp; Clinical Scope
                            </span>

                            <h2 className="mt-1 font-serif text-xl font-bold text-slate-900">
                                Techniques &amp; Options Available
                            </h2>

                        </div>

                        {/* Procedures Count */}
                        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10.5px] font-bold text-slate-700">

                            {procedures.length}{" "}
                            {procedures.length === 1
                                ? "Option"
                                : "Options"}

                        </span>

                    </div>

                    {/* Procedures List */}
                    <ol className="divide-y divide-slate-100">

                        {procedures.map((procedure, index) => (

                            <li
                                key={`${procedure}-${index}`}
                                className="flex items-start justify-between gap-3 py-3.5 first:pt-4 last:pb-1"
                            >

                                <div className="flex min-w-0 items-start gap-3.5">

                                    {/* Procedure Number */}
                                    <span
                                        aria-hidden="true"
                                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rose-200/80 bg-rose-50 font-serif text-xs font-bold text-[#C81018]"
                                    >

                                        {String(index + 1).padStart(2, "0")}

                                    </span>

                                    {/* Procedure Name */}
                                    <span className="text-[13.5px] font-medium leading-relaxed text-slate-900">

                                        {procedure}

                                    </span>

                                </div>

                                {/* Check Icon */}
                                <Check
                                    aria-hidden="true"
                                    className="mt-1 h-4 w-4 shrink-0 text-[#128C7E]"
                                />

                            </li>

                        ))}

                    </ol>

                </div>

            </article>
        );
    }
);

export default SubTreatmentProcedures;