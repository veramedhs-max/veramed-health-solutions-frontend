import { create } from "zustand";
import { apiClient } from "@/lib/apiClient";

export interface DoctorItem {
    id: string;
    _id: string;
    specialty: string;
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
    order: number;
    isActive: boolean;
}

export interface SpecialtyCategoryItem {
    id: string;
    _id: string;
    slug: string;
    label: string;
    shortLabel: string;
    tagline: string;
    iconKey: string;
    accentText: string;
    accentBg: string;
    order: number;
    doctors: DoctorItem[];
}

interface SpecialistState {
    specialties: SpecialtyCategoryItem[];
    isLoading: boolean;
    hasFetched: boolean;
    error: string | null;
    fetchSpecialists: (force?: boolean) => Promise<void>;
}

export const useSpecialistStore = create<SpecialistState>((set, get) => ({
    specialties: [],
    isLoading: false,
    hasFetched: false,
    error: null,

    fetchSpecialists: async (force = false) => {
        if (get().isLoading || (!force && get().hasFetched)) return;

        set({ isLoading: true, error: null });
        try {
            const response = await apiClient.get("/api/v1/veramed/specialists");
            const list: SpecialtyCategoryItem[] = response.data?.data ?? [];
            set({
                specialties: list,
                isLoading: false,
                hasFetched: true,
            });
        } catch (err: any) {
            const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load specialists.";
            set({
                isLoading: false,
                error: errorMessage,
            });
            console.error("Failed to fetch specialists:", err);
        }
    },
}));
