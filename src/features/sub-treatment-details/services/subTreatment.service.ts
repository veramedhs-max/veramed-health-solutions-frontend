import { apiClient } from "@/lib/apiClient";

import type { TreatmentItem } from "@/store/treatmentStore";

export const fetchSingleTreatment = async (
    slug: string
): Promise<TreatmentItem | null> => {

    const response = await apiClient.get(
        `/api/v1/veramed/treatments/${encodeURIComponent(slug)}`
    );

    const detail: TreatmentItem | null =
        response.data?.data ?? null;

    if (!detail) return null;

    // Normalize sub-treatments from the API response
    if (
        Array.isArray(response.data?.subTreatments) &&
        !detail.subTreatments
    ) {
        return {
            ...detail,
            subTreatments: response.data.subTreatments,
        };
    }

    return detail;
};