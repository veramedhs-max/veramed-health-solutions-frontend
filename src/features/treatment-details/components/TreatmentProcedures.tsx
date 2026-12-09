import { CheckCircle2 } from "lucide-react";

interface TreatmentProceduresProps {
    procedures?: string[] | null;
}

const TreatmentProcedures = ({
    procedures,
}: TreatmentProceduresProps) => {

    if (!procedures?.length) return null;

    return (
        <section
            id="procedures"
            className="w-full bg-white border-y border-slate-200/90 px-3.5 py-5 sm:rounded-2xl sm:border sm:shadow-sm sm:p-6 scroll-mt-24"
        >

            {/* Section Header */}

            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">

                <div className="flex items-center gap-2.5">

                    <span className="w-1 h-5 rounded-full bg-[#128C7E]" />

                    <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">

                        Procedures Included

                    </h2>

                </div>

                {/* Procedure Count */}

                <span className="px-2.5 py-1 rounded-full bg-[#F4F7FA] border border-slate-200 text-[11px] font-bold text-slate-800">

                    {procedures.length}{" "}

                    {procedures.length === 1
                        ? "Procedure"
                        : "Procedures"}

                </span>

            </div>

            {/* Procedures Grid */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">

                {procedures.map((procedure) => (

                    <div
                        key={procedure}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F4F7FA] border border-slate-200/80"
                    >

                        <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />

                        <span className="text-xs sm:text-[13px] font-medium text-slate-800 leading-snug">

                            {procedure}

                        </span>

                    </div>

                ))}

            </div>

        </section>
    );
};

export default TreatmentProcedures;