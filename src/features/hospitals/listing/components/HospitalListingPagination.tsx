import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import {
    getHospitalListingResultRange,
} from "../hospitalListing.utils";

import type {
    HospitalListingPagination as HospitalListingPaginationType,
} from "../hospitalListing.types";

interface HospitalListingPaginationProps {
    pagination: HospitalListingPaginationType | null;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
}

const HospitalListingPagination = ({
    pagination,
    onPageChange,
    isLoading = false,
}: HospitalListingPaginationProps) => {
    if (!pagination || pagination.totalPages <= 1) {
        return null;
    }

    const {
        page,
        totalPages,
        hasNextPage,
        hasPreviousPage,
    } = pagination;

    const { from, to, total } =
        getHospitalListingResultRange(pagination);

    return (
        <nav
            aria-label="Hospital listing pagination"
            className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row md:mt-8 md:pt-6"
        >

            {/* Result Range */}
            <p className="text-[12px] text-slate-500 sm:text-[13px]">
                Showing{" "}
                <span className="font-semibold text-[#0F2942]">
                    {from}–{to}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-[#0F2942]">
                    {total.toLocaleString("en-IN")}
                </span>{" "}
                hospitals
            </p>

            {/* Pagination Controls */}
            <div className="flex items-center justify-center gap-2 sm:gap-3">

                {/* Previous Page */}
                <button
                    type="button"
                    onClick={() => onPageChange(page - 1)}
                    disabled={!hasPreviousPage || isLoading}
                    aria-label="Go to previous page"
                    className="inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] font-semibold text-[#0F2942] transition-colors hover:border-[#C81018]/30 hover:text-[#C81018] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 sm:px-4 sm:text-[13px]"
                >
                    <ChevronLeft
                        size={16}
                        aria-hidden="true"
                    />

                    Previous
                </button>

                {/* Current Page */}
                <div
                    aria-live="polite"
                    className="flex min-h-11 items-center justify-center rounded-lg border border-red-100 bg-[#FFF5F5] px-3 text-[12px] font-bold text-[#C81018] sm:px-4 sm:text-[13px]"
                >
                    {page} / {totalPages}
                </div>

                {/* Next Page */}
                <button
                    type="button"
                    onClick={() => onPageChange(page + 1)}
                    disabled={!hasNextPage || isLoading}
                    aria-label="Go to next page"
                    className="inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] font-semibold text-[#0F2942] transition-colors hover:border-[#C81018]/30 hover:text-[#C81018] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 sm:px-4 sm:text-[13px]"
                >
                    Next

                    <ChevronRight
                        size={16}
                        aria-hidden="true"
                    />
                </button>

            </div>

        </nav>
    );
};

export default HospitalListingPagination;