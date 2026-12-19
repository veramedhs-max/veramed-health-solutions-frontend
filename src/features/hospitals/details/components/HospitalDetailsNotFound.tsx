import { memo } from "react";
import { ArrowLeft, Hospital, House } from "lucide-react";
import { Link } from "react-router-dom";

import {
    HOSPITAL_DETAILS_NAVIGATION,
    HOSPITAL_DETAILS_NOT_FOUND,
} from "../hospitalDetails.constants";

const HospitalDetailsNotFound = memo(function HospitalDetailsNotFound() {
    const { TITLE, DESCRIPTION, BACK_BUTTON } = HOSPITAL_DETAILS_NOT_FOUND;
    const { HOME_PATH, HOSPITALS_PATH } = HOSPITAL_DETAILS_NAVIGATION;

    return (
        <section
            aria-labelledby="hospital-not-found-heading"
            className="mx-auto flex min-h-[65vh] max-w-[1280px] items-center justify-center px-4 py-12 sm:px-6"
        >
            <div className="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white px-6 py-10 text-center shadow-[0_14px_36px_-18px_rgba(15,41,66,0.18)] sm:px-8">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200/80 bg-[#F4F7FA] text-[#0F2942]">
                    <Hospital size={30} strokeWidth={1.7} aria-hidden="true" />
                </div>

                <h1
                    id="hospital-not-found-heading"
                    className="font-display text-[21px] font-bold tracking-[-0.015em] text-[#0F2942] sm:text-2xl"
                >
                    {TITLE}
                </h1>

                <p className="mx-auto mt-2.5 max-w-sm text-[13.5px] leading-relaxed text-slate-500">
                    {DESCRIPTION}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                    <Link
                        to={HOSPITALS_PATH}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#C81018] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_18px_-6px_rgba(200,16,24,0.45)] transition-colors hover:bg-[#A50D14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81018] active:scale-[0.98]"
                    >
                        <ArrowLeft size={15} aria-hidden="true" />
                        <span>{BACK_BUTTON}</span>
                    </Link>

                    <Link
                        to={HOME_PATH}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200/90 bg-[#F8FAFC] px-5 py-2.5 text-[13.5px] font-bold text-[#0F2942] transition-colors hover:bg-slate-100"
                    >
                        <House size={15} aria-hidden="true" />
                        <span>Back to Home</span>
                    </Link>
                </div>
            </div>
        </section>
    );
});

export default HospitalDetailsNotFound;
