export const HOSPITAL_LISTING_PAGINATION = {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 12,
    MAX_LIMIT: 50,
} as const;

export const HOSPITAL_LISTING_SEARCH = {
    DEBOUNCE_MS: 250,
    MAX_LENGTH: 100,
} as const;

export const HOSPITAL_LISTING_SORT_OPTIONS = [
    {
        label: "Sort by",
        value: "default",
    },
    {
        label: "Newest",
        value: "newest",
    },
    {
        label: "Name: A to Z",
        value: "name_asc",
    },
    {
        label: "Name: Z to A",
        value: "name_desc",
    },
] as const;

export const HOSPITAL_LISTING_DEFAULT_FILTERS = {
    search: "",
    city: "",
    hospitalType: "",
    speciality: "",
    sort: "default",
    page: HOSPITAL_LISTING_PAGINATION.DEFAULT_PAGE,
    limit: HOSPITAL_LISTING_PAGINATION.DEFAULT_LIMIT,
} as const;

export const HOSPITAL_LISTING_FILTER_FIELDS = [
    {
        key: "city",
        label: "City",
        placeholder: "Select City",
    },
    {
        key: "hospitalType",
        label: "Hospital Type",
        placeholder: "Select Hospital Type",
    },
    {
        key: "speciality",
        label: "Specialities",
        placeholder: "Select Specialities",
    },
] as const;

export const HOSPITAL_LISTING_HERO = {
    TITLE_PREFIX: "Find the Right",
    TITLE_HIGHLIGHT: "Hospital",
    TITLE_SUFFIX: "in India",

    DESCRIPTION:
        "Explore hospitals based on medical specialities, locations and treatment requirements.",

    SEARCH_PLACEHOLDER:
        "Search hospitals, cities or specialities...",
} as const;

export const HOSPITAL_LISTING_UI = {
    SECTION_TITLE: "Explore Hospitals",
    VIEW_HOSPITAL: "View Hospital",
    CLEAR_FILTERS: "Clear Filters",
    RESET_FILTERS: "Reset Filters",
    RETRY: "Try Again",
    SKELETON_COUNT: 6,
} as const;

export const HOSPITAL_LISTING_EMPTY_STATE = {
    TITLE: "No Hospitals Found",

    DESCRIPTION:
        "We couldn't find any hospitals matching your search or selected filters. Try adjusting your preferences.",
} as const;

export const HOSPITAL_LISTING_ERROR_STATE = {
    TITLE: "Unable to Load Hospitals",

    DESCRIPTION:
        "Something went wrong while fetching hospitals. Please try again.",
} as const;
