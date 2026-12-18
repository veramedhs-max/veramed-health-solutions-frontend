import {
    ArrowDownUp,
    ChevronDown,
} from "lucide-react";

import {
    HOSPITAL_LISTING_UI,
    HOSPITAL_LISTING_SORT_OPTIONS,
} from "../hospitalListing.constants";

import {
    formatHospitalResultCount,
} from "../hospitalListing.utils";

import type {
    HospitalListingSort,
} from "../hospitalListing.types";

interface HospitalListingToolbarProps {
    totalHospitals: number | null;
    sort: HospitalListingSort;
    isLoading: boolean;

    onSortChange: (sort: HospitalListingSort) => void;
}

const HospitalListingToolbar = ({
    totalHospitals,
    sort,
    isLoading,
    onSortChange,
}: HospitalListingToolbarProps) => {
    return (
        <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">

            {/* Section Heading and Result Count */}
            <div className="min-w-0">

                <h2
                    id="hospital-results-heading"
                    className="text-[16px] font-bold leading-snug text-[#0F2942] sm:text-xl md:text-2xl"
                >
                    {HOSPITAL_LISTING_UI.SECTION_TITLE}
                </h2>

                <p
                    aria-live="polite"
                    className="mt-1 text-[11px] font-medium text-slate-500 sm:text-[13px]"
                >
                    {isLoading
                        ? "Loading hospitals..."
                        : totalHospitals !== null
                            ? formatHospitalResultCount(
                                totalHospitals,
                            )
                            : null}
                </p>

            </div>

            {/* Sort Dropdown */}
            <div className="relative shrink-0">

                <ArrowDownUp
                    size={15}
                    className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#526778] sm:left-3"
                    aria-hidden="true"
                />

                <select
                    value={sort}
                    onChange={(event) => {
                        const selectedOption =
                            HOSPITAL_LISTING_SORT_OPTIONS.find(
                                ({ value }) =>
                                    value === event.target.value,
                            );

                        if (selectedOption) {
                            onSortChange(selectedOption.value);
                        }
                    }}
                    aria-label="Sort hospitals"
                    className="h-11 max-w-[145px] appearance-none rounded-lg border border-slate-200 bg-white pl-8 pr-7 text-[12px] font-medium text-[#0F2942] outline-none transition-colors hover:border-slate-300 focus:border-[#C81018]/50 sm:h-12 sm:max-w-none sm:pl-9 sm:pr-9 sm:text-[13px]"
                >
                    {HOSPITAL_LISTING_SORT_OPTIONS.map(
                        ({ label, value }) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ),
                    )}
                </select>

                <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 sm:right-3"
                    aria-hidden="true"
                />

            </div>

        </div>
    );
};

export default HospitalListingToolbar;