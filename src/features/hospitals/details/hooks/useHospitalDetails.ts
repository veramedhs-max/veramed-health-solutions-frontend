import {
    useState,
    useEffect,
    useMemo,
    useCallback,
} from "react";

import {
    getHospitalDetailsApi,
    HospitalDetailsApiError,
} from "../hospitalDetails.api";

import {
    HOSPITAL_DETAILS_DOCTORS,
} from "../hospitalDetails.constants";

import {
    deduplicateHospitalDoctors,
    getDisplayableHospitalCertificates,
    getHospitalOverviewPreview,
} from "../hospitalDetails.utils";

import type {
    HospitalDetailsRequestState,
} from "../hospitalDetails.types";
interface UseHospitalDetailsOptions {
    apiBaseUrl: string;
    slug?: string;
}
interface KeyedHospitalRequestState {
    key: string;
    state: HospitalDetailsRequestState;
}
export const useHospitalDetails = ({
    apiBaseUrl,
    slug,
}: UseHospitalDetailsOptions) => {
    const [request, setRequest] =
        useState<KeyedHospitalRequestState | null>(null);

    const [retryVersion, setRetryVersion] = useState(0);

    const [expandedOverviewKey, setExpandedOverviewKey] =
        useState<string | null>(null);

    const [expandedDoctorsKey, setExpandedDoctorsKey] =
        useState<string | null>(null);
    const normalizedSlug = slug?.trim() ?? "";
    const requestKey = useMemo(
        () =>
            JSON.stringify([
                apiBaseUrl,
                normalizedSlug,
                retryVersion,
            ]),
        [
            apiBaseUrl,
            normalizedSlug,
            retryVersion,
        ],
    );
    useEffect(() => {
        if (!normalizedSlug) {
            return;
        }

        const controller = new AbortController();

        const fetchHospitalDetails = async () => {
            try {
                const response =
                    await getHospitalDetailsApi({
                        apiBaseUrl,
                        slug: normalizedSlug,
                        signal: controller.signal,
                    });

                if (controller.signal.aborted) {
                    return;
                }

                setRequest({
                    key: requestKey,

                    state: {
                        status: "success",
                        data: response.data,
                    },
                });
            } catch (error) {
                if (controller.signal.aborted) {
                    return;
                }

                // Hospital not found
                if (
                    error instanceof HospitalDetailsApiError &&
                    error.statusCode === 404
                ) {
                    setRequest({
                        key: requestKey,

                        state: {
                            status: "not-found",
                        },
                    });

                    return;
                }

                // Handle other request failures
                setRequest({
                    key: requestKey,

                    state: {
                        status: "error",

                        message:
                            error instanceof Error
                                ? error.message
                                : "Unable to fetch hospital details.",

                        ...(error instanceof HospitalDetailsApiError && {
                            statusCode: error.statusCode,
                        }),
                    },
                });
            }
        };

        void fetchHospitalDetails();

        return () => controller.abort();
    }, [
        apiBaseUrl,
        normalizedSlug,
        requestKey,
    ]);
    const requestState: HospitalDetailsRequestState =
        !normalizedSlug
            ? {
                status: "not-found",
            }
            : request && request.key === requestKey
                ? request.state
                : {
                    status: "loading",
                };

    const hospital =
        requestState.status === "success"
            ? requestState.data
            : null;

    const isLoading =
        requestState.status === "loading";

    const isNotFound =
        requestState.status === "not-found";

    const error =
        requestState.status === "error"
            ? requestState.message
            : null;
    const overview = useMemo(
        () =>
            getHospitalOverviewPreview(
                hospital?.overview ?? "",
            ),
        [hospital?.overview],
    );

    const isOverviewExpanded =
        expandedOverviewKey === requestKey;

    const overviewText = isOverviewExpanded
        ? overview.fullText
        : overview.previewText;
    const handleToggleOverview = useCallback(() => {
        setExpandedOverviewKey((previous) =>
            previous === requestKey
                ? null
                : requestKey,
        );
    }, [requestKey]);
    const doctors = useMemo(
        () =>
            deduplicateHospitalDoctors(
                hospital?.doctors ?? [],
            ),
        [hospital?.doctors],
    );

    const totalDoctors = doctors.length;
    const isShowingAllDoctors =
        expandedDoctorsKey === requestKey;

    const visibleDoctors = useMemo(
        () =>
            isShowingAllDoctors
                ? doctors
                : doctors.slice(
                    0,
                    HOSPITAL_DETAILS_DOCTORS.INITIAL_VISIBLE_COUNT,
                ),
        [
            doctors,
            isShowingAllDoctors,
        ],
    );

    const hasMoreDoctors =
        totalDoctors >
        HOSPITAL_DETAILS_DOCTORS.INITIAL_VISIBLE_COUNT;

    const handleToggleDoctors = useCallback(() => {
        setExpandedDoctorsKey((previous) =>
            previous === requestKey
                ? null
                : requestKey,
        );
    }, [requestKey]);

    const certificates = useMemo(
        () =>
            getDisplayableHospitalCertificates(
                hospital?.certificates ?? [],
            ),
        [hospital?.certificates],
    );

    const hasCertificates =
        certificates.length > 0;

    const hasDoctors =
        doctors.length > 0;

    const handleRetry = useCallback(() => {
        setRetryVersion(
            (previous) => previous + 1,
        );
    }, []);

    return {
        // Hospital data
        hospital,

        // Request state
        isLoading,
        isNotFound,
        error,

        // Overview
        overviewText,
        isOverviewExpanded,
        canExpandOverview: overview.canExpand,
        handleToggleOverview,

        // Doctors
        doctors,
        visibleDoctors,
        totalDoctors,
        hasDoctors,
        hasMoreDoctors,
        isShowingAllDoctors,
        handleToggleDoctors,

        // Certificates
        certificates,
        hasCertificates,

        // Request handlers
        handleRetry,
    };
};