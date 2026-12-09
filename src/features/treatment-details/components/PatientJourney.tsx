import { PATIENT_JOURNEY_STEPS } from "../treatment-details.constants";

const PatientJourney = () => {

    return (
        <section
            id="journey"
            className="w-full bg-white border-y border-slate-200/90 px-3.5 py-5 sm:rounded-2xl sm:border sm:shadow-sm sm:p-6 scroll-mt-24"
        >

            {/* Section Header */}

            <div className="flex items-center gap-2.5 mb-4">

                <span className="w-1 h-5 rounded-full bg-[#C81018]" />

                <div>

                    <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">

                        How Veramed Supports Your Journey

                    </h2>

                    <p className="text-xs text-slate-500">

                        End-to-end care from your home country through safe recovery

                    </p>

                </div>

            </div>

            {/* Patient Journey Steps */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                {PATIENT_JOURNEY_STEPS.map((item) => {

                    const StepIcon = item.icon;

                    return (

                        <div
                            key={item.step}
                            className="rounded-xl border border-slate-200/80 bg-[#F4F7FA] p-3.5 flex items-start gap-3"
                        >

                            {/* Step Icon */}

                            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200/80 text-[#C81018] flex items-center justify-center shrink-0">

                                <StepIcon className="w-4 h-4" />

                            </div>

                            {/* Step Content */}

                            <div className="min-w-0">

                                <div className="flex items-center gap-1.5">

                                    <span className="text-[10px] font-extrabold text-[#C81018]">

                                        STEP {item.step}

                                    </span>

                                    <span className="text-xs font-bold text-slate-900">

                                        • {item.title}

                                    </span>

                                </div>

                                {/* Step Description */}

                                <p className="mt-1 text-[11.5px] text-slate-600 leading-snug">

                                    {item.text}

                                </p>

                            </div>

                        </div>

                    );

                })}

            </div>

        </section>
    );
};

export default PatientJourney;