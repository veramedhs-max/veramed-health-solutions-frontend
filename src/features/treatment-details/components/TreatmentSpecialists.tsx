import { Award, ArrowRight } from "lucide-react";

import type { TreatmentItem } from "@/store/treatmentStore";

import SpecialistCard from "./SpecialistCard";

type Specialist = NonNullable<TreatmentItem["relatedDoctors"]>[number];

interface TreatmentSpecialistsProps {
    treatment: TreatmentItem;
    doctors: Specialist[];
    onConsult: () => void;
    onWhatsApp: (customMessage?: string) => void;
}

const TreatmentSpecialists = ({
    treatment,
    doctors,
    onConsult,
    onWhatsApp,
}: TreatmentSpecialistsProps) => {

    return (
        <section
            id="specialists"
            className="w-full bg-white border-y border-slate-200/90 px-3.5 py-5 sm:rounded-2xl sm:border sm:shadow-sm sm:p-6 scroll-mt-24"
        >

            {/* Section Header */}

            <div className="mb-4">

                <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#C81018] mb-1">

                    <Award className="w-3.5 h-3.5" />

                    <span>Accredited Medical Faculty</span>

                </div>

                <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">

                    Top Specialists for {treatment.title}

                </h2>

            </div>

            {/* Specialists Grid */}

            {doctors.length > 0 ? (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {doctors.map((doctor) => (

                        <SpecialistCard
                            key={doctor._id}
                            doctor={doctor}
                            treatmentTitle={treatment.title}
                            onConsult={onConsult}
                            onWhatsApp={onWhatsApp}
                        />

                    ))}

                </div>

            ) : (

                /* Fallback When No Specialists Are Available */

                <div className="rounded-xl bg-[#F4F7FA] border border-slate-200 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">

                    <div>

                        <p className="text-sm font-bold text-slate-900">

                            Get Matched With Leading {treatment.title} Specialists

                        </p>

                        <p className="text-xs text-slate-600 mt-0.5">

                            Our medical team pairs you with department heads across
                            Medanta, Apollo, Fortis, Max &amp; Artemis.

                        </p>

                    </div>

                    {/* Consultation Button */}

                    <button
                        type="button"
                        onClick={onConsult}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C81018] hover:bg-[#B00A11] text-white text-xs font-bold shrink-0 active:scale-95"
                    >

                        <span>Match Me Now</span>

                        <ArrowRight className="w-3.5 h-3.5" />

                    </button>

                </div>

            )}

        </section>
    );
};

export default TreatmentSpecialists;