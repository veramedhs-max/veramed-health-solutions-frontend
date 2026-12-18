import { serializeHospitalListingQuery } from "./hospitalListing.utils";

import type {
    HospitalListingQueryParams,
    HospitalListingApiResponse,
} from "./hospitalListing.types";


interface HospitalListingRequestOptions {
    apiBaseUrl: string;
    params: HospitalListingQueryParams;
    signal?: AbortSignal;
}


export class HospitalListingApiError extends Error {
    constructor(
        message: string,
        public readonly statusCode: number,
    ) {
        super(message);
        this.name = "HospitalListingApiError";
    }
}

export const getHospitalListingApi = async <THospital>({
    apiBaseUrl,
    params,
    signal,
}: HospitalListingRequestOptions): Promise<
    HospitalListingApiResponse<THospital>
> => {
    const baseUrl = apiBaseUrl.replace(/\/+$/, "");

    const queryString = serializeHospitalListingQuery(params);

    const url = `${baseUrl}/hospitals${queryString ? `?${queryString}` : ""
        }`;

    const response = await fetch(url, {
        method: "GET",

        headers: {
            Accept: "application/json",
        },

        signal,
    });

    const payload = (await response
        .json()
        .catch(() => null)) as
        | Partial<HospitalListingApiResponse<THospital>>
        | null;


    // Handle unsuccessful responses
    if (!response.ok || payload?.success !== true) {
        throw new HospitalListingApiError(
            typeof payload?.message === "string"
                ? payload.message
                : "Unable to fetch hospitals.",

            response.ok ? 502 : response.status,
        );
    }

    // Validate the expected response structure
    if (
        !Array.isArray(payload.data) ||
        !payload.pagination
    ) {
        throw new HospitalListingApiError(
            "Invalid hospital listing response.",
            502,
        );
    }

    return {
        success: true,
        message: payload.message ?? "",
        data: payload.data,
        pagination: payload.pagination,
    };
};