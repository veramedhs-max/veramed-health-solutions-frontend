import { useEffect, useMemo } from "react";

import { useParams } from "react-router-dom";

import { useTreatmentStore } from "@/store/treatmentStore";

import {
    getSubTreatments,
    resolveParentTreatment,
    buildTreatmentSectionLinks,
} from "../treatment-details.utils";


export const useTreatmentDetails = () => {

    // Route Parameter

    const { slug } = useParams<{ slug: string }>();


    // Zustand Store

    const {
        selectedTreatment,
        allTreatments,
        isLoadingDetail,
        error,
        fetchTreatmentBySlug,
        fetchAllTreatmentsCatalog,
    } = useTreatmentStore();


    // Fetch Treatment Details & Catalog

    useEffect(() => {

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

        fetchAllTreatmentsCatalog(true);

        if (slug) {

            fetchTreatmentBySlug(slug);

        }

    }, [
        slug,
        fetchTreatmentBySlug,
        fetchAllTreatmentsCatalog,
    ]);


    // Ignore stale store selection from a previous route before useEffect fires
    const activeTreatment = useMemo(
        () =>
            slug && selectedTreatment?.slug === slug
                ? selectedTreatment
                : null,
        [slug, selectedTreatment]
    );

    const effectiveIsLoading =
        isLoadingDetail ||
        Boolean(
            slug &&
                selectedTreatment &&
                selectedTreatment.slug !== slug &&
                !error
        );


    // Resolve Sub-Treatments

    const subTreatments = useMemo(

        () => getSubTreatments(
            activeTreatment,
            allTreatments
        ),

        [activeTreatment, allTreatments]

    );


    // Resolve Parent Treatment

    const parentTreatmentInfo = useMemo(

        () => resolveParentTreatment(
            activeTreatment,
            allTreatments
        ),

        [activeTreatment, allTreatments]

    );


    // Related Doctors

    const relatedDoctors = useMemo(

        () => activeTreatment?.relatedDoctors ?? [],

        [activeTreatment?.relatedDoctors]

    );


    // Dynamic Section Navigation

    const sectionLinks = useMemo(

        () => buildTreatmentSectionLinks(
            activeTreatment,
            subTreatments.length,
            relatedDoctors.length
        ),

        [
            activeTreatment,
            subTreatments.length,
            relatedDoctors.length,
        ]

    );


    // Expose Treatment Details

    return {
        slug,
        selectedTreatment: activeTreatment,
        isLoadingDetail: effectiveIsLoading,
        error,
        subTreatments,
        parentTreatmentInfo,
        relatedDoctors,
        sectionLinks,
    };

};

export default useTreatmentDetails;