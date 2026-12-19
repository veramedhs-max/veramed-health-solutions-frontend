import {
    getHospitalDetailsApiPath,
} from "./hospitalDetails.utils";
import type {
    HospitalDetailsData,
    HospitalDetailsApiResponse,
} from "./hospitalDetails.types";

interface HospitalDetailsRequestOptions {
    apiBaseUrl: string;
    slug: string;
    signal?: AbortSignal;
}

export class HospitalDetailsApiError extends Error {
    readonly statusCode: number;
    constructor(
        message: string,
        statusCode: number,
    ) {
        super(message);
        this.name = "HospitalDetailsApiError";
        this.statusCode = statusCode;
    }
}

const isObject = (
    value: unknown,
): value is Record<string, unknown> => {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
};

const isHospitalDetailsData = (
    data: unknown,
): data is HospitalDetailsData => {
    if (!isObject(data)) {
        return false;
    }

    return (
        typeof data._id === "string" &&
        typeof data.name === "string" &&
        typeof data.slug === "string" &&
        typeof data.hospitalType === "string" &&
        typeof data.overview === "string" &&

        typeof data.totalSpecialities === "number" &&
        Number.isSafeInteger(data.totalSpecialities) &&
        data.totalSpecialities >= 0 &&
        isObject(data.image) &&
        typeof data.image.url === "string" &&
        isObject(data.location) &&
        typeof data.location.city === "string" &&
        typeof data.location.country === "string" &&
        Array.isArray(data.certificates) &&
        Array.isArray(data.doctors)
    );
};

export const getHospitalDetailsApi = async ({
    apiBaseUrl,
    slug,
    signal,
}: HospitalDetailsRequestOptions): Promise<
    HospitalDetailsApiResponse
> => {
    const normalizedSlug = slug.trim();

    if (!normalizedSlug) {
        throw new HospitalDetailsApiError(
            "Hospital slug is required.",
            400,
        );
    }

    const baseUrl = apiBaseUrl
        .trim()
        .replace(/\/+$/, "");

    const endpoint =
        getHospitalDetailsApiPath(normalizedSlug);

    const url = `${baseUrl}${endpoint}`;

    // Send API request
    const response = await fetch(url, {
        method: "GET",

        headers: {
            Accept: "application/json",
        },

        ...(signal && { signal }),
    });

    // Parse API response
    const payload: unknown = await response
        .json()
        .catch(() => null);

    // Validate response status
    if (
        !response.ok ||
        !isObject(payload) ||
        payload.status !== true
    ) {
        const message =
            isObject(payload) &&
                typeof payload.message === "string"
                ? payload.message
                : "Unable to fetch hospital details.";

        throw new HospitalDetailsApiError(
            message,
            response.ok ? 502 : response.status,
        );
    }

    // Validate hospital data
    if (!isHospitalDetailsData(payload.data)) {
        throw new HospitalDetailsApiError(
            "Invalid hospital details response.",
            502,
        );
    }

    // Return validated response
    return {
        status: true,
        message:
            typeof payload.message === "string"
                ? payload.message
                : "",
        data: payload.data,
    };
};