import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import type { TreatmentItem } from "@/store/treatmentStore";

import treatmentFallbackImg from "@/assets/serviceSection.jpeg";

import { fetchSingleTreatment } from "../services/subTreatment.service";
import { humanizeSlug } from "../subTreatment.utils";

export const useSubTreatmentDetails = () => {
    const { parentSlug, subSlug, childSlug } = useParams<{
        parentSlug: string;
        subSlug: string;
        childSlug?: string;
    }>();

    const isChildLevel = Boolean(childSlug);
    const targetSlug = childSlug || subSlug || "";

    // Treatment state
    const [activeItem, setActiveItem] =
        useState<TreatmentItem | null>(null);

    const [rootParentDetail, setRootParentDetail] =
        useState<TreatmentItem | null>(null);

    const [subParentDetail, setSubParentDetail] =
        useState<TreatmentItem | null>(null);

    const [isLoading, setIsLoading] = useState(true);

    const [loadError, setLoadError] =
        useState<string | null>(null);

    // Fetch treatment hierarchy
    useEffect(() => {
        let isCancelled = false;

        window.scrollTo({
            top: 0,
            behavior: "instant",
        });

        setActiveItem(null);
        setRootParentDetail(null);
        setSubParentDetail(null);
        setLoadError(null);

        if (!targetSlug) {
            setIsLoading(false);
            setLoadError("No treatment specified.");
            return;
        }

        setIsLoading(true);

        const loadHierarchy = async () => {
            try {
                const [targetRes, rootRes, midRes] =
                    await Promise.allSettled([
                        fetchSingleTreatment(targetSlug),

                        parentSlug
                            ? fetchSingleTreatment(parentSlug)
                            : Promise.resolve(null),

                        isChildLevel && subSlug
                            ? fetchSingleTreatment(subSlug)
                            : Promise.resolve(null),
                    ]);

                if (isCancelled) return;

                // Active treatment
                if (
                    targetRes.status === "fulfilled" &&
                    targetRes.value
                ) {
                    setActiveItem(targetRes.value);
                } else {
                    setActiveItem(null);

                    setLoadError(
                        "The requested procedure details could not be loaded."
                    );
                }

                // Root parent treatment
                setRootParentDetail(
                    rootRes.status === "fulfilled"
                        ? rootRes.value
                        : null
                );

                // Intermediate sub-treatment
                setSubParentDetail(
                    midRes.status === "fulfilled"
                        ? midRes.value
                        : null
                );
            } catch {
                if (!isCancelled) {
                    setLoadError(
                        "The requested procedure details could not be loaded."
                    );
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        };

        void loadHierarchy();

        return () => {
            isCancelled = true;
        };
    }, [targetSlug, parentSlug, subSlug, isChildLevel]);

    // Resolve root parent information
    const rootParentInfo = useMemo(() => {
        if (rootParentDetail) {
            return {
                slug: rootParentDetail.slug,
                title: rootParentDetail.title,
                image: rootParentDetail.image,
            };
        }

        const populated =
            !isChildLevel &&
                activeItem?.parentTreatment &&
                typeof activeItem.parentTreatment === "object"
                ? activeItem.parentTreatment
                : null;

        return {
            slug: populated?.slug || parentSlug || "",
            title: populated?.title || humanizeSlug(parentSlug),
            image: undefined,
        };
    }, [
        rootParentDetail,
        isChildLevel,
        activeItem,
        parentSlug,
    ]);

    // Resolve intermediate parent information
    const midSubParentInfo = useMemo(() => {
        if (!isChildLevel) return null;

        if (subParentDetail) {
            return {
                slug: subParentDetail.slug,
                title: subParentDetail.title,
                image: subParentDetail.image,
            };
        }

        const populated =
            activeItem?.parentTreatment &&
                typeof activeItem.parentTreatment === "object"
                ? activeItem.parentTreatment
                : null;

        return {
            slug: populated?.slug || subSlug || "",
            title: populated?.title || humanizeSlug(subSlug),
            image: undefined,
        };
    }, [
        isChildLevel,
        subParentDetail,
        activeItem,
        subSlug,
    ]);

    // Immediate parent information
    const immediateParentDetail = isChildLevel
        ? subParentDetail
        : rootParentDetail;

    const immediateParentTitle = isChildLevel
        ? midSubParentInfo?.title ?? rootParentInfo.title
        : rootParentInfo.title;

    const immediateParentHref = isChildLevel
        ? `/treatments/${rootParentInfo.slug}/${midSubParentInfo?.slug || subSlug || ""}`
        : `/treatments/${rootParentInfo.slug}`;

    // Child treatments
    const childTreatments = useMemo<TreatmentItem[]>(() => {
        if (!activeItem?.subTreatments?.length) {
            return [];
        }

        return [...activeItem.subTreatments].sort(
            (a, b) => (a.order ?? 0) - (b.order ?? 0)
        );
    }, [activeItem]);

    // Sibling treatments
    const siblingTreatments = useMemo<TreatmentItem[]>(() => {
        if (
            !activeItem ||
            !immediateParentDetail?.subTreatments?.length
        ) {
            return [];
        }

        return immediateParentDetail.subTreatments
            .filter((item) => item._id !== activeItem._id)
            .sort(
                (a, b) => (a.order ?? 0) - (b.order ?? 0)
            );
    }, [activeItem, immediateParentDetail]);

    // Hero image with hierarchical fallback
    const heroImageSrc =
        activeItem?.image?.trim() ||
        midSubParentInfo?.image?.trim() ||
        rootParentInfo.image?.trim() ||
        treatmentFallbackImg;

    // Check whether treatment metrics are available
    const hasMetrics = Boolean(
        activeItem?.costRange ||
        activeItem?.hospitalStay ||
        activeItem?.recoveryTime
    );

    return {
        // Route information
        parentSlug,
        subSlug,
        childSlug,
        targetSlug,
        isChildLevel,

        // Treatment data
        activeItem,
        rootParentDetail,
        subParentDetail,

        // Request state
        isLoading,
        loadError,

        // Parent hierarchy
        rootParentInfo,
        midSubParentInfo,
        immediateParentDetail,
        immediateParentTitle,
        immediateParentHref,

        // Related treatments
        childTreatments,
        siblingTreatments,

        // Derived UI data
        heroImageSrc,
        hasMetrics,
    };
};