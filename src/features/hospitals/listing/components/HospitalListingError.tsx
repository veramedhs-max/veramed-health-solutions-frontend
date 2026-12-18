import {
    AlertCircle,
    RefreshCw,
} from "lucide-react";

import {
    HOSPITAL_LISTING_ERROR_STATE,
    HOSPITAL_LISTING_UI,
} from "../hospitalListing.constants";

interface HospitalListingErrorProps {
    onRetry: () => void;
}

const HospitalListingError = ({
    onRetry,
}: HospitalListingErrorProps) => {
    return (
        <section
            aria-labelledby="hospital-error-heading"
            className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-5 py-10 text-center md:min-h-[340px] md:py-14"
        >

            {/* Error Icon */}
            <div className="mb-4 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#FFF2F2] md:h-[88px] md:w-[88px]">
                <AlertCircle
                    size={32}
                    strokeWidth={1.6}
                    className="text-[#C81018]"
                    aria-hidden="true"
                />
            </div>

            {/* Error Message */}
            <div role="alert">

                <h3
                    id="hospital-error-heading"
                    className="text-lg font-bold text-[#0F2942] md:text-xl"
                >
                    {HOSPITAL_LISTING_ERROR_STATE.TITLE}
                </h3>

                <p className="mt-2 max-w-[380px] text-[13px] leading-relaxed text-slate-500 md:text-sm">
                    {HOSPITAL_LISTING_ERROR_STATE.DESCRIPTION}
                </p>

            </div>

            {/* Retry Button */}
            <button
                type="button"
                onClick={onRetry}
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#C81018] px-6 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81018]"
            >
                <RefreshCw
                    size={15}
                    aria-hidden="true"
                />

                {HOSPITAL_LISTING_UI.RETRY}
            </button>

        </section>
    );
};

export default HospitalListingError;