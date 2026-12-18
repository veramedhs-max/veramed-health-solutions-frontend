import {
    Search,
    MapPin,
    Building2,
    Stethoscope,
    ChevronDown,
    X,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import {
    HOSPITAL_LISTING_HERO,
    HOSPITAL_LISTING_SEARCH,
    HOSPITAL_LISTING_FILTER_FIELDS,
    HOSPITAL_LISTING_UI,
} from "../hospitalListing.constants";

import type {
    HospitalListingFilters as HospitalListingFiltersType,
    HospitalListingFilterKey,
    HospitalListingFilterOptions,
    HospitalListingFilterChangeHandler,
} from "../hospitalListing.types";

// ==========================================
// Component Props
// ==========================================

interface HospitalListingFiltersProps {
    filters: HospitalListingFiltersType;
    filterOptions: HospitalListingFilterOptions;
    isFilteringEnabled: boolean;
    hasActiveFilters: boolean;

    onFilterChange: HospitalListingFilterChangeHandler;
    onClearFilters: () => void;
}

// ==========================================
// Filter Icons
// ==========================================

const FILTER_ICONS: Record<
    HospitalListingFilterKey,
    LucideIcon
> = {
    city: MapPin,
    hospitalType: Building2,
    speciality: Stethoscope,
};

// ==========================================
// Component
// ==========================================

const HospitalListingFilters = ({
    filters,
    filterOptions,
    isFilteringEnabled,
    hasActiveFilters,
    onFilterChange,
    onClearFilters,
}: HospitalListingFiltersProps) => {
    return (
        <div className="w-full">

            <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-[1.25fr_1.15fr] lg:items-center lg:gap-4">

                {/* Search Bar */}
                <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 transition-colors focus-within:border-[#C81018]/50">

                    <Search
                        size={19}
                        className="shrink-0 text-slate-400"
                        aria-hidden="true"
                    />

                    <input
                        type="search"
                        value={filters.search}
                        onChange={(event) =>
                            onFilterChange(
                                "search",
                                event.target.value,
                            )
                        }
                        maxLength={
                            HOSPITAL_LISTING_SEARCH.MAX_LENGTH
                        }
                        placeholder={
                            HOSPITAL_LISTING_HERO.SEARCH_PLACEHOLDER
                        }
                        aria-label="Search hospitals"
                        disabled={!isFilteringEnabled}
                        className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#0F2942] outline-none placeholder:text-slate-400 disabled:cursor-not-allowed sm:text-sm [&::-webkit-search-cancel-button]:hidden"
                    />

                    {filters.search && isFilteringEnabled && (
                        <button
                            type="button"
                            onClick={() =>
                                onFilterChange("search", "")
                            }
                            aria-label="Clear search"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#C81018]"
                        >
                            <X size={16} />
                        </button>
                    )}

                </div>

                {/* Dropdown Filters */}
                <div className="grid grid-cols-[0.8fr_1.15fr_1.05fr] gap-2 sm:grid-cols-3 sm:gap-3">

                    {HOSPITAL_LISTING_FILTER_FIELDS.map(
                        ({ key, label }) => {
                            const Icon = FILTER_ICONS[key];

                            const options = filterOptions[key];

                            const isDisabled =
                                !isFilteringEnabled ||
                                options.length === 0;

                            return (
                                <div
                                    key={key}
                                    className="relative min-w-0"
                                >

                                    {/* Filter Icon */}
                                    <Icon
                                        size={14}
                                        className="pointer-events-none absolute left-2.5 top-1/2 hidden -translate-y-1/2 text-[#526778] min-[380px]:block sm:left-3"
                                        aria-hidden="true"
                                    />

                                    {/* Dropdown */}
                                    <select
                                        value={filters[key]}
                                        onChange={(event) =>
                                            onFilterChange(
                                                key,
                                                event.target.value,
                                            )
                                        }
                                        aria-label={label}
                                        disabled={isDisabled}
                                        className="h-11 w-full appearance-none truncate rounded-lg border border-slate-200 bg-white pl-2 pr-5 text-[11px] font-medium text-[#0F2942] outline-none transition-colors focus:border-[#C81018]/50 disabled:cursor-not-allowed disabled:bg-slate-50 min-[380px]:pl-7 sm:h-12 sm:pl-9 sm:pr-8 sm:text-[13px]"
                                    >
                                        <option value="">
                                            {label}
                                        </option>

                                        {options.map(
                                            ({
                                                label: optionLabel,
                                                value,
                                            }) => (
                                                <option
                                                    key={value}
                                                    value={value}
                                                >
                                                    {optionLabel}
                                                </option>
                                            ),
                                        )}
                                    </select>

                                    {/* Dropdown Arrow */}
                                    <ChevronDown
                                        size={13}
                                        className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-500 sm:right-3"
                                        aria-hidden="true"
                                    />

                                </div>
                            );
                        },
                    )}

                </div>

            </div>

            {/* Clear Active Filters */}
            {hasActiveFilters && (
                <div className="mt-3 flex justify-end">
                    <button
                        type="button"
                        onClick={onClearFilters}
                        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#C81018] transition-colors hover:text-red-800"
                    >
                        <X size={14} aria-hidden="true" />

                        {HOSPITAL_LISTING_UI.CLEAR_FILTERS}
                    </button>
                </div>
            )}

            {!isFilteringEnabled && (
                <p className="mt-2 text-[11px] text-slate-500">
                    Search and filters are currently unavailable.
                </p>
            )}

        </div>
    );
};

export default HospitalListingFilters;
