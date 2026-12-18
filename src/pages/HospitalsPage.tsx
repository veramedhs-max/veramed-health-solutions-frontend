import { useCallback } from "react";

import HospitalListingEmpty from "@/features/hospitals/listing/components/HospitalListingEmpty";
import HospitalListingError from "@/features/hospitals/listing/components/HospitalListingError";
import HospitalListingFilters from "@/features/hospitals/listing/components/HospitalListingFilters";
import HospitalListingGrid from "@/features/hospitals/listing/components/HospitalListingGrid";
import HospitalListingHero from "@/features/hospitals/listing/components/HospitalListingHero";
import HospitalListingPagination from "@/features/hospitals/listing/components/HospitalListingPagination";
import HospitalListingSkeleton from "@/features/hospitals/listing/components/HospitalListingSkeleton";
import HospitalListingToolbar from "@/features/hospitals/listing/components/HospitalListingToolbar";
import { useHospitalListing } from "@/features/hospitals/listing/hooks/useHospitalListing";
import type {
  HospitalListingCardData,
  HospitalListingSort,
} from "@/features/hospitals/listing/hospitalListing.types";

const RAW_API_ORIGIN = (import.meta.env.VITE_API_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

const HOSPITAL_API_BASE_URL = RAW_API_ORIGIN.endsWith("/api/v1/veramed")
  ? RAW_API_ORIGIN
  : `${RAW_API_ORIGIN}/api/v1/veramed`;

const HospitalsPage = () => {
  const {
    hospitals,
    totalHospitals,
    pagination,
    isLoading,
    isEmpty,
    error,
    filters,
    filterOptions,
    isFilteringEnabled,
    hasActiveFilters,
    handleFilterChange,
    handlePageChange,
    handleClearFilters,
    handleRetry,
  } = useHospitalListing<HospitalListingCardData>({
    apiBaseUrl: HOSPITAL_API_BASE_URL,
    serverFilteringEnabled: false,
  });

  const handleSortChange = useCallback(
    (nextSort: HospitalListingSort) => {
      handleFilterChange("sort", nextSort);
    },
    [handleFilterChange],
  );

  const onPageChange = useCallback(
    (nextPage: number) => {
      handlePageChange(nextPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [handlePageChange],
  );

  return (
    <main className="min-h-screen bg-[#F6F8FA]">
      {/* Hospital Listing Hero + Search & Filters */}
      <HospitalListingHero>
        <HospitalListingFilters
          filters={filters}
          filterOptions={filterOptions}
          isFilteringEnabled={isFilteringEnabled}
          hasActiveFilters={hasActiveFilters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      </HospitalListingHero>

      {/* Hospital Listing Results Container */}
      <section
        aria-labelledby="hospital-results-heading"
        className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 md:py-8 lg:px-8"
      >
        <HospitalListingToolbar
          totalHospitals={pagination ? totalHospitals : null}
          sort={filters.sort}
          isLoading={isLoading}
          onSortChange={handleSortChange}
        />

        {isLoading ? (
          <HospitalListingSkeleton />
        ) : error ? (
          <HospitalListingError onRetry={handleRetry} />
        ) : isEmpty ? (
          <HospitalListingEmpty
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />
        ) : (
          <>
            <HospitalListingGrid hospitals={hospitals} />

            <HospitalListingPagination
              pagination={pagination}
              onPageChange={onPageChange}
              isLoading={isLoading}
            />
          </>
        )}
      </section>
    </main>
  );
};

export default HospitalsPage;
