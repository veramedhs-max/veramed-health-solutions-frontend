import { memo, useId } from "react";
import { ChevronDown, Stethoscope } from "lucide-react";

import HospitalDetailsDoctorCard from "./HospitalDetailsDoctorCard";
import { HOSPITAL_DETAILS_DOCTORS } from "../hospitalDetails.constants";
import type { HospitalDetailsDoctorCardData } from "../hospitalDetails.types";

interface HospitalDetailsDoctorsProps {
    visibleDoctors: readonly HospitalDetailsDoctorCardData[];
    totalDoctors: number;
    hasMoreDoctors: boolean;
    isShowingAllDoctors: boolean;
    onToggleDoctors: () => void;
}

const HospitalDetailsDoctors = memo(function HospitalDetailsDoctors({
    visibleDoctors,
    totalDoctors,
    hasMoreDoctors,
    isShowingAllDoctors,
    onToggleDoctors,
}: HospitalDetailsDoctorsProps) {
    const headingId = useId();
    const doctorsGridId = useId();

    const { TITLE, VIEW_ALL, SHOW_FEWER, EMPTY_MESSAGE } =
        HOSPITAL_DETAILS_DOCTORS;

    const hasDoctors = visibleDoctors.length > 0;

    return (
        <section
            aria-labelledby={headingId}
            className="border-y border-slate-200/80 bg-white px-4 py-5 sm:rounded-2xl sm:border sm:p-6 md:p-7 sm:shadow-[0_8px_26px_-18px_rgba(15,41,66,0.16)]"
        >
            {/* Section Header */}
            <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5 sm:items-center">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-200/70 bg-[#FFF2F2] text-[#C81018] sm:h-11 sm:w-11">
                        <Stethoscope
                            size={19}
                            strokeWidth={1.9}
                            aria-hidden="true"
                        />
                    </div>

                    <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C81018] sm:text-[10.5px]">
                            Medical Faculty
                        </p>
                        <h2
                            id={headingId}
                            className="font-display mt-0.5 text-[18px] font-bold leading-snug tracking-[-0.015em] text-[#0F2942] sm:text-[21px] md:text-[23px]"
                        >
                            {TITLE}
                        </h2>
                    </div>
                </div>

                {hasDoctors && (
                    <span className="shrink-0 rounded-full border border-slate-200/90 bg-[#F4F7FA] px-3 py-1 text-[11px] font-bold tabular-nums text-[#0F2942] sm:text-xs">
                        {totalDoctors} {totalDoctors === 1 ? "Doctor" : "Doctors"}
                    </span>
                )}
            </div>

            {/* Doctors Grid */}
            {hasDoctors ? (
                <div
                    id={doctorsGridId}
                    className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4"
                >
                    {visibleDoctors.map((doctor) => (
                        <HospitalDetailsDoctorCard
                            key={doctor._id}
                            doctor={doctor}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-[#F8FAFC] p-4">
                    <Stethoscope
                        size={18}
                        className="shrink-0 text-slate-400"
                        aria-hidden="true"
                    />
                    <p className="text-[13px] leading-relaxed text-slate-600">
                        {EMPTY_MESSAGE}
                    </p>
                </div>
            )}

            {/* View All Doctors Toggle */}
            {hasDoctors && hasMoreDoctors && (
                <div className="mt-5 flex justify-center">
                    <button
                        type="button"
                        onClick={onToggleDoctors}
                        aria-expanded={isShowingAllDoctors}
                        aria-controls={doctorsGridId}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-[#F8FAFC] px-6 py-2.5 text-[12.5px] font-bold text-[#0F2942] transition-colors hover:border-[#C81018]/35 hover:bg-[#FFF5F5] hover:text-[#C81018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81018] active:scale-[0.98] sm:w-auto sm:min-w-[230px]"
                    >
                        <span>
                            {isShowingAllDoctors
                                ? SHOW_FEWER
                                : `${VIEW_ALL} (${totalDoctors})`}
                        </span>

                        <ChevronDown
                            size={16}
                            aria-hidden="true"
                            className={`text-[#C81018] transition-transform duration-200 ${
                                isShowingAllDoctors ? "rotate-180" : ""
                            }`}
                        />
                    </button>
                </div>
            )}
        </section>
    );
});

export default HospitalDetailsDoctors;
