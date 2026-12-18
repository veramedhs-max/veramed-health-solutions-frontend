import {
    HOSPITAL_LISTING_DEFAULT_FILTERS,
    HOSPITAL_LISTING_FILTER_FIELDS,
    HOSPITAL_LISTING_PAGINATION,
    HOSPITAL_LISTING_SEARCH,
} from "./hospitalListing.constants";

import type {
    HospitalListingCardData,
    HospitalListingFilterOption,
    HospitalListingFilterOptions,
    HospitalListingFilters,
    HospitalListingNamedItem,
    HospitalListingPagination,
    HospitalListingQueryParams,
    HospitalListingState,
} from "./hospitalListing.types";

const SPECIALITY_MIN_PREFIX = "min:";

export const createDefaultHospitalListingState =
    (): HospitalListingState => ({
        ...HOSPITAL_LISTING_DEFAULT_FILTERS,
    });

export const normalizeHospitalSearch = (
    value: string,
): string => {
    return value
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, HOSPITAL_LISTING_SEARCH.MAX_LENGTH);
};

const normalizePositiveInteger = (
    value: number,
    fallback: number,
): number => {
    return Number.isSafeInteger(value) && value > 0
        ? value
        : fallback;
};

export const buildHospitalListingQueryParams = (
    state: HospitalListingState,
): HospitalListingQueryParams => {
    const search = normalizeHospitalSearch(state.search);

    const city = state.city.trim();
    const hospitalType = state.hospitalType.trim();
    const speciality = state.speciality.trim();

    const page = normalizePositiveInteger(
        state.page,
        HOSPITAL_LISTING_PAGINATION.DEFAULT_PAGE,
    );

    const limit = Math.min(
        normalizePositiveInteger(
            state.limit,
            HOSPITAL_LISTING_PAGINATION.DEFAULT_LIMIT,
        ),
        HOSPITAL_LISTING_PAGINATION.MAX_LIMIT,
    );

    return {
        page,
        limit,

        ...(search && { search }),

        ...(city && { city }),

        ...(hospitalType && { hospitalType }),

        ...(speciality && { speciality }),

        ...(state.sort !== "default" && {
            sort: state.sort,
        }),
    };
};

export const serializeHospitalListingQuery = (
    params: HospitalListingQueryParams,
): string => {
    const searchParams = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
        if (
            value !== undefined &&
            value !== null &&
            value !== ""
        ) {
            searchParams.set(key, String(value));
        }
    }

    return searchParams.toString();
};

export const countActiveHospitalFilters = (
    filters: HospitalListingFilters,
): number => {
    return HOSPITAL_LISTING_FILTER_FIELDS.filter(
        ({ key }) => filters[key].trim().length > 0,
    ).length;
};

export const hasActiveHospitalFilters = (
    filters: HospitalListingFilters,
): boolean => {
    return (
        normalizeHospitalSearch(filters.search).length > 0 ||
        countActiveHospitalFilters(filters) > 0
    );
};

export const resetHospitalListingFilters = (
    state: HospitalListingState,
): HospitalListingState => ({
    ...createDefaultHospitalListingState(),

    // Preserve the current sorting and page size.
    sort: state.sort,
    limit: state.limit,
});

export const getHospitalListingResultRange = (
    pagination: HospitalListingPagination,
) => {
    const { page, limit, total } = pagination;

    const offset = (page - 1) * limit;

    if (total === 0 || offset >= total) {
        return {
            from: 0,
            to: 0,
            total,
        };
    }

    return {
        from: offset + 1,
        to: Math.min(offset + limit, total),
        total,
    };
};

export const formatHospitalResultCount = (
    total: number,
): string => {
    const formattedTotal = new Intl.NumberFormat("en-IN").format(
        total,
    );

    return `${formattedTotal} ${total === 1 ? "Hospital" : "Hospitals"
        }`;
};

export const getHospitalDetailsPath = (
    slug: string,
): string => {
    return `/hospital/${encodeURIComponent(slug.trim())}`;
};

// ==========================================
// Client-Side Filter Derivation & Matching
// ==========================================

function asRecord(item: unknown): Partial<HospitalListingCardData> {
    return typeof item === "object" && item !== null
        ? (item as Partial<HospitalListingCardData>)
        : {};
}

function extractNamedSpecialities(
    record: Partial<HospitalListingCardData>,
): string[] {
    const rawList = record.specialities ?? record.specialties ?? [];
    if (!Array.isArray(rawList)) return [];

    const names: string[] = [];
    for (const entry of rawList) {
        let text = "";
        if (typeof entry === "string") {
            text = entry.trim();
        } else if (typeof entry === "object" && entry !== null) {
            const obj = entry as HospitalListingNamedItem;
            text = (obj.label ?? obj.name ?? obj.title ?? "").trim();
        }
        if (text && !names.includes(text)) {
            names.push(text);
        }
    }
    return names;
}

export function deriveHospitalFilterOptions<THospital>(
    hospitals: readonly THospital[],
): HospitalListingFilterOptions {
    const citySet = new Set<string>();
    const typeSet = new Set<string>();
    const namedSpecialitySet = new Set<string>();
    const specialityCountsSet = new Set<number>();

    for (const item of hospitals) {
        const record = asRecord(item);

        const city = record.location?.city?.trim();
        if (city) citySet.add(city);

        const hospitalType = record.hospitalType?.trim();
        if (hospitalType) typeSet.add(hospitalType);

        for (const specName of extractNamedSpecialities(record)) {
            namedSpecialitySet.add(specName);
        }

        const count = Number(record.totalSpecialities);
        if (Number.isFinite(count) && count > 0) {
            specialityCountsSet.add(count);
        }
    }

    const toSortedOptions = (
        values: Iterable<string>,
    ): HospitalListingFilterOption[] =>
        Array.from(values)
            .sort((a, b) => a.localeCompare(b))
            .map((val) => ({ label: val, value: val }));

    let specialityOptions: HospitalListingFilterOption[];

    if (namedSpecialitySet.size > 0) {
        specialityOptions = toSortedOptions(namedSpecialitySet);
    } else {
        specialityOptions = Array.from(specialityCountsSet)
            .sort((a, b) => a - b)
            .map((count) => ({
                label: `${count}+ Specialities`,
                value: `${SPECIALITY_MIN_PREFIX}${count}`,
            }));
    }

    return {
        city: toSortedOptions(citySet),
        hospitalType: toSortedOptions(typeSet),
        speciality: specialityOptions,
    };
}

export function filterHospitalsClientSide<THospital>(
    hospitals: readonly THospital[],
    filters: Pick<
        HospitalListingFilters,
        "search" | "city" | "hospitalType" | "speciality"
    >,
): THospital[] {
    const normalizedQuery = normalizeHospitalSearch(
        filters.search,
    ).toLowerCase();
    const queryTokens = normalizedQuery
        ? normalizedQuery.split(" ").filter(Boolean)
        : [];

    const selectedCity = filters.city.trim().toLowerCase();
    const selectedType = filters.hospitalType.trim().toLowerCase();
    const selectedSpeciality = filters.speciality.trim();

    const isMinThreshold = selectedSpeciality.startsWith(
        SPECIALITY_MIN_PREFIX,
    );
    const minSpecialitiesThreshold = isMinThreshold
        ? Number(
            selectedSpeciality.slice(SPECIALITY_MIN_PREFIX.length),
        )
        : NaN;

    return hospitals.filter((item) => {
        const record = asRecord(item);

        // 1. City match
        if (selectedCity) {
            const itemCity = (
                record.location?.city ?? ""
            ).trim().toLowerCase();
            if (itemCity !== selectedCity) return false;
        }

        // 2. Hospital Type match
        if (selectedType) {
            const itemType = (
                record.hospitalType ?? ""
            ).trim().toLowerCase();
            if (itemType !== selectedType) return false;
        }

        // 3. Specialities match (named speciality or minimum count threshold)
        if (selectedSpeciality) {
            if (
                isMinThreshold &&
                Number.isFinite(minSpecialitiesThreshold)
            ) {
                const count = Number(record.totalSpecialities ?? 0);
                if (count < minSpecialitiesThreshold) return false;
            } else {
                const target = selectedSpeciality.toLowerCase();
                const named = extractNamedSpecialities(record);
                const matchesNamed = named.some(
                    (s) => s.toLowerCase() === target,
                );
                if (!matchesNamed) return false;
            }
        }

        // 4. Multi-token Search match
        if (queryTokens.length > 0) {
            const namedSpecs = extractNamedSpecialities(record).join(" ");
            const searchableHaystack = [
                record.name,
                record.hospitalType,
                record.location?.city,
                record.location?.country,
                record.slug?.replace(/-/g, " "),
                record.totalSpecialities
                    ? `${record.totalSpecialities} specialities`
                    : "",
                namedSpecs,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesAllTokens = queryTokens.every((token) =>
                searchableHaystack.includes(token),
            );
            if (!matchesAllTokens) return false;
        }

        return true;
    });
}

export function paginateHospitalsClientSide<THospital>(
    filteredHospitals: readonly THospital[],
    requestedPage: number,
    requestedLimit: number,
): {
    items: THospital[];
    pagination: HospitalListingPagination;
} {
    const limit = Math.min(
        normalizePositiveInteger(
            requestedLimit,
            HOSPITAL_LISTING_PAGINATION.DEFAULT_LIMIT,
        ),
        HOSPITAL_LISTING_PAGINATION.MAX_LIMIT,
    );

    const total = filteredHospitals.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const page = Math.min(
        normalizePositiveInteger(
            requestedPage,
            HOSPITAL_LISTING_PAGINATION.DEFAULT_PAGE,
        ),
        totalPages,
    );

    const startIndex = (page - 1) * limit;
    const items = filteredHospitals.slice(
        startIndex,
        startIndex + limit,
    );

    return {
        items,
        pagination: {
            page,
            limit,
            total,
            totalPages,
            hasPreviousPage: page > 1,
            hasNextPage: page < totalPages,
        },
    };
}
