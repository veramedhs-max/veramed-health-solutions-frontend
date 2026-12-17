import { useCallback, useEffect, useRef, useState } from "react";
import { apiClient } from "@/lib/apiClient";

import { HOSPITAL_API_ENDPOINTS } from "../hospital.constants";
import type {
    FeaturedHospital,
    FeaturedHospitalsApiResponse,
} from "../hospital.types";
import { normalizeHospitalItem } from "../hospital.utils";

function isAbortError(err: unknown): boolean {
    if (typeof err !== "object" || err === null) return false;
    const candidate = err as { code?: string; name?: string };
    return (
        candidate.code === "ERR_CANCELED" ||
        candidate.name === "CanceledError" ||
        candidate.name === "AbortError"
    );
}

function getApiErrorMessage(err: unknown): string {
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
    return "Unable to load featured hospitals right now.";
}

export interface UseFeaturedHospitalsResult {
    readonly hospitals: readonly FeaturedHospital[];
    readonly isLoading: boolean;
    readonly error: string | null;
    readonly refetch: () => Promise<void>;
}

export function useFeaturedHospitals(): UseFeaturedHospitalsResult {
    const [hospitals, setHospitals] = useState<readonly FeaturedHospital[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchFeaturedHospitals = useCallback(async () => {
        abortControllerRef.current?.abort();
        const controller = new AbortController();
        abortControllerRef.current = controller;

        setIsLoading(true);
        setError(null);

        try {
            const response =
                await apiClient.get<FeaturedHospitalsApiResponse>(
                    HOSPITAL_API_ENDPOINTS.FEATURED,
                    { signal: controller.signal }
                );

            if (controller.signal.aborted) return;

            const rawItems =
                response.data?.data ?? response.data?.hospitals ?? [];

            const normalized = rawItems
                .filter((item) => item?.isActive !== false)
                .map((item, index) => normalizeHospitalItem(item, index))
                .sort((a, b) => a.order - b.order);

            setHospitals(normalized);
        } catch (err: unknown) {
            if (isAbortError(err) || controller.signal.aborted) {
                return;
            }
            setError(getApiErrorMessage(err));
            console.error("Failed to fetch featured hospitals:", err);
        } finally {
            if (!controller.signal.aborted) {
                setIsLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        void fetchFeaturedHospitals();

        return () => {
            abortControllerRef.current?.abort();
        };
    }, [fetchFeaturedHospitals]);

    return {
        hospitals,
        isLoading,
        error,
        refetch: fetchFeaturedHospitals,
    };
}
