import {
    useState,
    useEffect,
    useMemo,
    useCallback,
} from "react";

import { getHospitalListingApi } from "../hospitalListing.api";

import {
    HOSPITAL_LISTING_SEARCH,
    HOSPITAL_LISTING_PAGINATION,
} from "../hospitalListing.constants";

import {
    createDefaultHospitalListingState,
    normalizeHospitalSearch,
    buildHospitalListingQueryParams,
    serializeHospitalListingQuery,
    countActiveHospitalFilters,
    hasActiveHospitalFilters,
    resetHospitalListingFilters,
    deriveHospitalFilterOptions,
    filterHospitalsClientSide,
    paginateHospitalsClientSide,
} from "../hospitalListing.utils";

import type {
    HospitalListingState,
    HospitalListingApiResponse,
    HospitalListingFilterOptions,
    HospitalListingFilterChangeHandler,
    HospitalListingQueryParams,
} from "../hospitalListing.types";

interface UseHospitalListingOptions {
    apiBaseUrl: string;
    serverFilteringEnabled?: boolean;
    filterOptions?: Partial<HospitalListingFilterOptions>;
}

type HospitalListingRequestState<THospital> =
    | {
          key: string;
          status: "success";
          response: HospitalListingApiResponse<THospital>;
      }
    | {
          key: string;
          status: "error";
          message: string;
      };

export const useHospitalListing = <THospital>({
    apiBaseUrl,
    serverFilteringEnabled = false,
    filterOptions: providedFilterOptions,
}: UseHospitalListingOptions) => {
    const [state, setState] = useState<HospitalListingState>(
        createDefaultHospitalListingState,
    );

    const [requestState, setRequestState] =
        useState<HospitalListingRequestState<THospital> | null>(
            null,
        );

    const [retryVersion, setRetryVersion] = useState(0);

    const normalizedSearch = useMemo(
        () => normalizeHospitalSearch(state.search),
        [state.search],
    );

    const [debouncedSearch, setDebouncedSearch] =
        useState(normalizedSearch);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            setDebouncedSearch(normalizedSearch);
        }, HOSPITAL_LISTING_SEARCH.DEBOUNCE_MS);

        return () => window.clearTimeout(timeoutId);
    }, [normalizedSearch]);

    const isSearchPending =
        normalizedSearch !== debouncedSearch;

    // Build API query parameters:
    // - Server filtering mode: forward search, filters, sort, page, limit
    // - Client filtering mode: fetch full catalog sorted by backend sort so
    //   client-side search, dropdown filters, and pagination work instantaneously
    const apiParams = useMemo<HospitalListingQueryParams>(() => {
        if (serverFilteringEnabled) {
            return buildHospitalListingQueryParams({
                search: debouncedSearch,
                city: state.city,
                hospitalType: state.hospitalType,
                speciality: state.speciality,
                sort: state.sort,
                page: state.page,
                limit: state.limit,
            });
        }

        return {
            page: 1,
            limit: HOSPITAL_LISTING_PAGINATION.MAX_LIMIT,
            ...(state.sort !== "default" && {
                sort: state.sort,
            }),
        };
    }, [
        serverFilteringEnabled,
        debouncedSearch,
        state.city,
        state.hospitalType,
        state.speciality,
        state.sort,
        state.page,
        state.limit,
    ]);

    const requestKey = useMemo(
        () =>
            JSON.stringify([
                apiBaseUrl,
                serializeHospitalListingQuery(apiParams),
                retryVersion,
            ]),
        [apiBaseUrl, apiParams, retryVersion],
    );

    useEffect(() => {
        if (serverFilteringEnabled && isSearchPending) {
            return;
        }

        const controller = new AbortController();

        const fetchHospitals = async () => {
            try {
                const firstPageResponse =
                    await getHospitalListingApi<THospital>({
                        apiBaseUrl,
                        params: apiParams,
                        signal: controller.signal,
                    });

                if (controller.signal.aborted) {
                    return;
                }

                let combinedResponse = firstPageResponse;

                // In client-filtering mode, if totalPages > 1, fetch remaining pages so
                // search and dropdown filters cover 100% of hospitals in the database
                if (
                    !serverFilteringEnabled &&
                    firstPageResponse.pagination.totalPages > 1
                ) {
                    const remainingPages = Array.from(
                        {
                            length:
                                firstPageResponse.pagination
                                    .totalPages - 1,
                        },
                        (_, idx) => idx + 2,
                    );

                    const extraResponses = await Promise.all(
                        remainingPages.map((pageNumber) =>
                            getHospitalListingApi<THospital>({
                                apiBaseUrl,
                                params: {
                                    ...apiParams,
                                    page: pageNumber,
                                },
                                signal: controller.signal,
                            }),
                        ),
                    );

                    if (controller.signal.aborted) {
                        return;
                    }

                    const mergedData = [
                        ...firstPageResponse.data,
                        ...extraResponses.flatMap((res) => res.data),
                    ];

                    combinedResponse = {
                        ...firstPageResponse,
                        data: mergedData,
                    };
                }

                setRequestState({
                    key: requestKey,
                    status: "success",
                    response: combinedResponse,
                });
            } catch (err) {
                if (controller.signal.aborted) {
                    return;
                }

                setRequestState({
                    key: requestKey,
                    status: "error",
                    message:
                        err instanceof Error
                            ? err.message
                            : "Unable to fetch hospitals.",
                });
            }
        };

        void fetchHospitals();

        return () => controller.abort();
    }, [
        apiBaseUrl,
        apiParams,
        requestKey,
        serverFilteringEnabled,
        isSearchPending,
    ]);

    const isNetworkLoading = requestState?.key !== requestKey;

    const isLoading = serverFilteringEnabled
        ? isSearchPending || isNetworkLoading
        : isNetworkLoading;

    const rawResponse =
        !isNetworkLoading && requestState?.status === "success"
            ? requestState.response
            : null;

    const error =
        !isLoading && requestState?.status === "error"
            ? requestState.message
            : null;

    // Derive dropdown options from fetched dataset (merged with any explicit filterOptions)
    const resolvedFilterOptions =
        useMemo<HospitalListingFilterOptions>(() => {
            const derived = deriveHospitalFilterOptions(
                rawResponse?.data ?? [],
            );

            return {
                city:
                    providedFilterOptions?.city &&
                    providedFilterOptions.city.length > 0
                        ? providedFilterOptions.city
                        : derived.city,
                hospitalType:
                    providedFilterOptions?.hospitalType &&
                    providedFilterOptions.hospitalType.length > 0
                        ? providedFilterOptions.hospitalType
                        : derived.hospitalType,
                speciality:
                    providedFilterOptions?.speciality &&
                    providedFilterOptions.speciality.length > 0
                        ? providedFilterOptions.speciality
                        : derived.speciality,
            };
        }, [rawResponse?.data, providedFilterOptions]);

    // Resolve visible hospitals & pagination (server-filtered vs client-filtered)
    const clientView = useMemo(() => {
        if (serverFilteringEnabled || !rawResponse) {
            return null;
        }

        const filtered = filterHospitalsClientSide(
            rawResponse.data,
            {
                search: debouncedSearch,
                city: state.city,
                hospitalType: state.hospitalType,
                speciality: state.speciality,
            },
        );

        return paginateHospitalsClientSide(
            filtered,
            state.page,
            state.limit,
        );
    }, [
        serverFilteringEnabled,
        rawResponse,
        debouncedSearch,
        state.city,
        state.hospitalType,
        state.speciality,
        state.page,
        state.limit,
    ]);

    const hospitals = serverFilteringEnabled
        ? (rawResponse?.data ?? [])
        : (clientView?.items ?? []);

    const pagination = serverFilteringEnabled
        ? (rawResponse?.pagination ?? null)
        : (clientView?.pagination ?? null);

    const totalHospitals = pagination?.total ?? 0;

    const isEmpty =
        !isLoading &&
        rawResponse !== null &&
        hospitals.length === 0;

    const handleFilterChange =
        useCallback<HospitalListingFilterChangeHandler>(
            (key, value) => {
                setState((previous) => {
                    if (previous[key] === value) {
                        return previous;
                    }

                    return {
                        ...previous,
                        [key]: value,
                        page: HOSPITAL_LISTING_PAGINATION.DEFAULT_PAGE,
                    };
                });
            },
            [],
        );

    const handlePageChange = useCallback((page: number) => {
        if (!Number.isSafeInteger(page) || page < 1) {
            return;
        }

        setState((previous) =>
            previous.page === page
                ? previous
                : {
                      ...previous,
                      page,
                  },
        );
    }, []);

    const handleLimitChange = useCallback((limit: number) => {
        if (!Number.isSafeInteger(limit) || limit < 1) {
            return;
        }

        const normalizedLimit = Math.min(
            limit,
            HOSPITAL_LISTING_PAGINATION.MAX_LIMIT,
        );

        setState((previous) =>
            previous.limit === normalizedLimit
                ? previous
                : {
                      ...previous,
                      limit: normalizedLimit,
                      page: HOSPITAL_LISTING_PAGINATION.DEFAULT_PAGE,
                  },
        );
    }, []);

    const handleClearFilters = useCallback(() => {
        setState(resetHospitalListingFilters);
    }, []);

    const handleReset = useCallback(() => {
        setState(createDefaultHospitalListingState());
    }, []);

    const handleRetry = useCallback(() => {
        setRetryVersion((previous) => previous + 1);
    }, []);

    const activeFilterCount = useMemo(
        () => countActiveHospitalFilters(state),
        [state],
    );

    const hasFilters = useMemo(
        () => hasActiveHospitalFilters(state),
        [state],
    );

    return {
        // Hospital data
        hospitals,
        totalHospitals,
        pagination,

        // Request state
        isLoading,
        isEmpty,
        error,

        // Filters
        filters: state,
        filterOptions: resolvedFilterOptions,
        activeFilterCount,
        hasActiveFilters: hasFilters,
        isFilteringEnabled: true,

        // Handlers
        handleFilterChange,
        handlePageChange,
        handleLimitChange,
        handleClearFilters,
        handleReset,
        handleRetry,
    };
};
