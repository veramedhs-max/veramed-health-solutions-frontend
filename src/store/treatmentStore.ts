import { create } from "zustand";
import { apiClient } from "@/lib/apiClient";

export interface TreatmentFaq {
    question: string;
    answer: string;
}

export interface TreatmentRelatedDoctor {
    _id: string;
    name: string;
    designation: string;
    qualification: string;
    hospital: string;
    city: string;
    experience: string;
    procedures: string;
    expertise: string[];
    image: string;
    whatsappNumber?: string;
}

export interface TreatmentParentRef {
    _id: string;
    slug?: string;
    title?: string;
}

export interface TreatmentItem {
    _id: string;
    slug: string;
    title: string;
    shortDescription: string;
    seoDescription?: string;
    longDescription?: string;
    image: string;
    category: string;
    parentTreatment?: string | TreatmentParentRef | null;
    subTreatments?: TreatmentItem[];
    overview: string;
    procedures: string[];
    costRange: string;
    hospitalStay: string;
    recoveryTime: string;
    faqs: TreatmentFaq[];
    relatedSpecialty?: {
        _id: string;
        slug: string;
        label: string;
        shortLabel: string;
        iconKey: string;
    } | null;
    relatedDoctors?: TreatmentRelatedDoctor[];
    whatsappNumber?: string;
    isFeatured: boolean;
    order: number;
    isActive: boolean;
}

/**
 * Returns true strictly for top-level parent treatments (parentTreatment is null/empty).
 */
export const isParentTreatment = (
    item: Pick<TreatmentItem, "parentTreatment">
): boolean => {
    const parent = item.parentTreatment;
    if (parent === null || parent === undefined || parent === "") {
        return true;
    }
    if (typeof parent === "object" && !parent._id) {
        return true;
    }
    return false;
};

/**
 * Extracts the parent treatment _id whether parentTreatment is a string ID or populated object.
 */
export const getParentTreatmentId = (
    item: Pick<TreatmentItem, "parentTreatment">
): string | null => {
    const parent = item.parentTreatment;
    if (!parent) return null;
    if (typeof parent === "string") return parent;
    return parent._id ?? null;
};

const extractErrorMessage = (err: unknown, fallback: string): string => {
    if (typeof err === "object" && err !== null) {
        const maybeAxios = err as {
            response?: { data?: { message?: string } };
            message?: string;
        };
        if (maybeAxios.response?.data?.message) {
            return maybeAxios.response.data.message;
        }
        if (maybeAxios.message) {
            return maybeAxios.message;
        }
    }
    return fallback;
};

interface TreatmentState {
    featuredTreatments: TreatmentItem[];
    treatments: TreatmentItem[];
    allTreatments: TreatmentItem[];
    categories: string[];
    selectedTreatment: TreatmentItem | null;
    hasFetchedFeatured: boolean;
    hasFetchedCatalog: boolean;
    isLoadingFeatured: boolean;
    isLoadingList: boolean;
    isLoadingCatalog: boolean;
    isLoadingDetail: boolean;
    error: string | null;
    fetchFeaturedTreatments: (force?: boolean) => Promise<void>;
    fetchAllTreatmentsCatalog: (force?: boolean) => Promise<void>;
    fetchTreatments: (params?: {
        category?: string;
        search?: string;
    }) => Promise<void>;
    fetchTreatmentBySlug: (slug: string) => Promise<void>;
}

export const useTreatmentStore = create<TreatmentState>((set, get) => ({
    featuredTreatments: [],
    treatments: [],
    allTreatments: [],
    categories: [],
    selectedTreatment: null,
    hasFetchedFeatured: false,
    hasFetchedCatalog: false,
    isLoadingFeatured: false,
    isLoadingList: false,
    isLoadingCatalog: false,
    isLoadingDetail: false,
    error: null,

    fetchFeaturedTreatments: async (force = false) => {
        if (get().isLoadingFeatured || (!force && get().hasFetchedFeatured)) {
            return;
        }

        set({ isLoadingFeatured: true, error: null });
        try {
            // Request extra items so filtering out any sub-treatments still leaves >= 8 parents
            const response = await apiClient.get(
                "/api/v1/veramed/treatments?featured=true&limit=24"
            );
            const rawList: TreatmentItem[] = response.data?.data ?? [];
            const parentOnlyFeatured = rawList.filter(isParentTreatment);

            set({
                featuredTreatments: parentOnlyFeatured,
                isLoadingFeatured: false,
                hasFetchedFeatured: true,
            });
        } catch (err: unknown) {
            const errorMessage = extractErrorMessage(
                err,
                "Failed to load featured treatments."
            );
            set({
                isLoadingFeatured: false,
                error: errorMessage,
            });
            console.error("Failed to fetch featured treatments:", err);
        }
    },

    fetchAllTreatmentsCatalog: async (force = true) => {
        if (!force && get().hasFetchedCatalog) {
            return;
        }

        set({ isLoadingCatalog: true });
        try {
            const response = await apiClient.get(
                "/api/v1/veramed/treatments?limit=200"
            );
            const rawList: TreatmentItem[] = response.data?.data ?? [];
            set({
                allTreatments: rawList,
                hasFetchedCatalog: true,
                isLoadingCatalog: false,
            });
        } catch (err: unknown) {
            set({ isLoadingCatalog: false });
            console.error("Failed to fetch full treatments catalog:", err);
        }
    },

    fetchTreatments: async (params = {}) => {
        set({ isLoadingList: true, error: null });
        try {
            const isUnfiltered =
                (!params.category || params.category === "all") &&
                !(params.search && params.search.trim());

            const query = new URLSearchParams();
            if (params.category && params.category !== "all") {
                query.set("category", params.category);
            }
            if (params.search && params.search.trim()) {
                query.set("search", params.search.trim());
            }

            const qs = query.toString();
            const url = qs
                ? `/api/v1/veramed/treatments?limit=200&${qs}`
                : "/api/v1/veramed/treatments?limit=200";

            const response = await apiClient.get(url);
            const rawList: TreatmentItem[] = response.data?.data ?? [];
            const parentOnlyList = rawList.filter(isParentTreatment);

            // Derive category tabs strictly from parent treatments when unfiltered
            const nextCategories = isUnfiltered
                ? Array.from(
                    new Set(
                        parentOnlyList
                            .map((item) => item.category?.trim())
                            .filter((cat): cat is string => Boolean(cat))
                    )
                )
                : get().categories.length > 0
                    ? get().categories
                    : (response.data?.categories ?? []);

            set({
                treatments: parentOnlyList,
                ...(isUnfiltered
                    ? {
                        allTreatments: rawList,
                        hasFetchedCatalog: true,
                    }
                    : {}),
                categories: nextCategories,
                isLoadingList: false,
            });
        } catch (err: unknown) {
            const errorMessage = extractErrorMessage(
                err,
                "Failed to load treatments."
            );
            set({
                isLoadingList: false,
                error: errorMessage,
            });
            console.error("Failed to fetch treatments:", err);
        }
    },

    fetchTreatmentBySlug: async (slug: string) => {
        set({ isLoadingDetail: true, error: null, selectedTreatment: null });
        try {
            const response = await apiClient.get(
                `/api/v1/veramed/treatments/${encodeURIComponent(slug)}`
            );
            const detail: TreatmentItem | null = response.data?.data ?? null;
            const topLevelSubs: TreatmentItem[] | undefined =
                response.data?.subTreatments;

            if (detail && Array.isArray(topLevelSubs) && !detail.subTreatments) {
                detail.subTreatments = topLevelSubs;
            }

            set({
                selectedTreatment: detail,
                isLoadingDetail: false,
            });
        } catch (err: unknown) {
            const errorMessage = extractErrorMessage(
                err,
                "Failed to load treatment details."
            );
            set({
                isLoadingDetail: false,
                error: errorMessage,
            });
            console.error("Failed to fetch treatment details:", err);
        }
    },
}));
