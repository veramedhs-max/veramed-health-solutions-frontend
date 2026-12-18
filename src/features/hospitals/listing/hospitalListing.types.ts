import type {
    HOSPITAL_LISTING_SORT_OPTIONS,
    HOSPITAL_LISTING_FILTER_FIELDS,
} from "./hospitalListing.constants";

export type HospitalListingSort =
    (typeof HOSPITAL_LISTING_SORT_OPTIONS)[number]["value"];

export type HospitalListingFilterKey =
    (typeof HOSPITAL_LISTING_FILTER_FIELDS)[number]["key"];

export interface HospitalListingFilters {
    search: string;
    city: string;
    hospitalType: string;
    speciality: string;
    sort: HospitalListingSort;
}

export interface HospitalListingState
    extends HospitalListingFilters {
    page: number;
    limit: number;
}

export interface HospitalListingFilterOption {
    label: string;
    value: string;
}

export type HospitalListingFilterOptions = Record<
    HospitalListingFilterKey,
    readonly HospitalListingFilterOption[]
>;

export interface HospitalListingQueryParams {
    page: number;
    limit: number;

    search?: string;
    city?: string;
    hospitalType?: string;
    speciality?: string;

    sort?: Exclude<HospitalListingSort, "default">;
}

export interface HospitalListingPagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

export interface HospitalListingApiResponse<THospital> {
    success: boolean;
    message: string;
    data: THospital[];
    pagination: HospitalListingPagination;
}

export interface HospitalListingFilterOptionsResponse {
    success: boolean;
    message: string;
    data: HospitalListingFilterOptions;
}

export type HospitalListingFilterChangeHandler = <
    K extends keyof HospitalListingFilters,
>(
    key: K,
    value: HospitalListingFilters[K],
) => void;

export interface HospitalListingNamedItem {
    name?: string;
    title?: string;
    label?: string;
}

export interface HospitalListingCardData {
    _id: string;
    name: string;
    slug: string;

    image: {
        url: string;
    };

    location: {
        city: string;
        country: string;
    };

    hospitalType: string;
    totalSpecialities: number;
    specialities?: ReadonlyArray<string | HospitalListingNamedItem>;
    specialties?: ReadonlyArray<string | HospitalListingNamedItem>;
}
