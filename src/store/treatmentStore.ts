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

export interface TreatmentItem {
    _id: string;
    slug: string;
    title: string;
    shortDescription: string;
    image: string;
    category: string;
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

interface TreatmentState {
    featuredTreatments: TreatmentItem[];
    treatments: TreatmentItem[];
    categories: string[];
    selectedTreatment: TreatmentItem | null;
    hasFetchedFeatured: boolean;
    isLoadingFeatured: boolean;
    isLoadingList: boolean;
    isLoadingDetail: boolean;
    error: string | null;
    fetchFeaturedTreatments: (force?: boolean) => Promise<void>;
    fetchTreatments: (params?: {
        category?: string;
        search?: string;
    }) => Promise<void>;
    fetchTreatmentBySlug: (slug: string) => Promise<void>;
}

export const useTreatmentStore = create<TreatmentState>((set, get) => ({
    featuredTreatments: [],
    treatments: [],
    categories: [],
    selectedTreatment: null,
    hasFetchedFeatured: false,
    isLoadingFeatured: false,
    isLoadingList: false,
    isLoadingDetail: false,
    error: null,

    fetchFeaturedTreatments: async (force = false) => {
        if (get().isLoadingFeatured || (!force && get().hasFetchedFeatured)) return;

        set({ isLoadingFeatured: true, error: null });
        try {
            const response = await apiClient.get(
                "/api/v1/veramed/treatments?featured=true&limit=8"
            );
            const list: TreatmentItem[] = response.data?.data ?? [];
            set({
                featuredTreatments: list,
                isLoadingFeatured: false,
                hasFetchedFeatured: true,
            });
        } catch (err: any) {
            const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load featured treatments.";
            set({
                isLoadingFeatured: false,
                error: errorMessage,
            });
            console.error("Failed to fetch featured treatments:", err);
        }
    },

    fetchTreatments: async (params = {}) => {
        set({ isLoadingList: true, error: null });
        try {
            const query = new URLSearchParams();
            if (params.category && params.category !== "all") {
                query.set("category", params.category);
            }
            if (params.search && params.search.trim()) {
                query.set("search", params.search.trim());
            }

            const qs = query.toString();
            const url = qs
                ? `/api/v1/veramed/treatments?${qs}`
                : "/api/v1/veramed/treatments";

            const response = await apiClient.get(url);
            set({
                treatments: response.data?.data ?? [],
                categories: response.data?.categories ?? [],
                isLoadingList: false,
            });
        } catch (err: any) {
            const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load treatments.";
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
            set({
                selectedTreatment: response.data?.data ?? null,
                isLoadingDetail: false,
            });
        } catch (err: any) {
            const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load treatment details.";
            set({
                isLoadingDetail: false,
                error: errorMessage,
            });
            console.error("Failed to fetch treatment details:", err);
        }
    },
}));
