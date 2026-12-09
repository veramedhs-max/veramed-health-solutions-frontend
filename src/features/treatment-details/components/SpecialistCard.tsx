import {
    Building2,
    CalendarCheck,
    GraduationCap,
    MessageCircle,
} from "lucide-react";

import type { TreatmentItem } from "@/store/treatmentStore";

import doctorFallbackImg from "@/assets/html study/doctor.jpg";

type Specialist = NonNullable<TreatmentItem["relatedDoctors"]>[number];

interface SpecialistCardProps {
    doctor: Specialist;
    treatmentTitle: string;
    onConsult: () => void;
    onWhatsApp: (customMessage?: string) => void;
}

const SpecialistCard = ({
    doctor,
    treatmentTitle,
    onConsult,
    onWhatsApp,
}: SpecialistCardProps) => {

    const {
        name,
        image,
        experience,
        designation,
        qualification,
        hospital,
        city,
        expertise,
        procedures,
    } = doctor;

    return (
        <article className="rounded-2xl border border-slate-200 bg-[#F4F7FA]/75 p-4 flex flex-col justify-between hover:border-[#C81018]/40 hover:shadow-md transition-all">

            <div>

                {/* Doctor Profile */}

                <div className="flex gap-3.5 items-start">

                    {/* Doctor Image */}

                    <div className="relative w-[72px] h-[88px] rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0 shadow-sm">

                        <img
                            src={image || doctorFallbackImg}
                            alt={name}
                            loading="lazy"
                            onError={(e) => {
                                if (
                                    e.currentTarget.src !==
                                    new URL(
                                        doctorFallbackImg,
                                        window.location.href
                                    ).href
                                ) {
                                    e.currentTarget.src =
                                        doctorFallbackImg;
                                }
                            }}
                            className="w-full h-full object-cover object-top"
                        />

                        {/* Experience Badge */}

                        {experience && (

                            <span className="absolute bottom-1 left-1 right-1 text-center py-0.5 rounded bg-slate-900/90 text-[9px] font-bold text-white">

                                {experience}

                            </span>

                        )}

                    </div>

                    {/* Doctor Information */}

                    <div className="min-w-0 flex-1">

                        <h3 className="text-sm font-bold text-slate-900 leading-snug truncate">

                            {name}

                        </h3>

                        <p className="text-[11px] font-semibold text-[#C81018] leading-snug line-clamp-2 mt-0.5">

                            {designation}

                        </p>

                        {/* Qualification */}

                        {qualification && (

                            <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-600">

                                <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />

                                <span className="truncate">

                                    {qualification}

                                </span>

                            </div>

                        )}

                        {/* Hospital & Location */}

                        <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-800 font-semibold">

                            <Building2 className="w-3.5 h-3.5 text-slate-600 shrink-0" />

                            <span className="truncate">

                                {hospital}
                                {city ? `, ${city}` : ""}

                            </span>

                        </div>

                    </div>

                </div>

                {/* Expertise & Procedures */}

                {((expertise?.length ?? 0) > 0 || procedures) && (

                    <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-1.5">

                        {/* Expertise Tags */}

                        <div className="flex flex-wrap gap-1">

                            {expertise?.slice(0, 2).map((skill) => (

                                <span
                                    key={skill}
                                    className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-medium text-slate-700"
                                >

                                    {skill}

                                </span>

                            ))}

                        </div>

                        {/* Procedures Badge */}

                        {procedures && (

                            <span className="text-[10px] font-bold text-[#C81018] bg-rose-50 border border-rose-200/70 px-2 py-0.5 rounded-md">

                                {procedures}

                            </span>

                        )}

                    </div>

                )}

            </div>

            {/* Consultation Actions */}

            <div className="mt-3 pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-2">

                {/* Book Consultation */}

                <button
                    type="button"
                    onClick={onConsult}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-full bg-[#C81018] hover:bg-[#B00A11] text-white text-[11px] font-bold active:scale-95 transition-all"
                >

                    <CalendarCheck className="w-3.5 h-3.5" />

                    <span>Book Consult</span>

                </button>

                {/* WhatsApp Free Opinion */}

                <button
                    type="button"
                    onClick={() =>
                        onWhatsApp(
                            `Hello Veramed Health Solutions, I would like a medical opinion with ${name} (${hospital}) regarding ${treatmentTitle}.`
                        )
                    }
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-full bg-white hover:bg-emerald-50 border border-slate-300 text-slate-900 text-[11px] font-bold active:scale-95 transition-all"
                >

                    <MessageCircle className="w-3.5 h-3.5 text-[#128C7E]" />

                    <span>Free Opinion</span>

                </button>

            </div>

        </article>
    );
};

export default SpecialistCard;