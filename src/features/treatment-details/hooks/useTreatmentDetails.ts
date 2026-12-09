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


    // Resolve Sub-Treatments

    const subTreatments = useMemo(

        () => getSubTreatments(
            selectedTreatment,
            allTreatments
        ),

        [selectedTreatment, allTreatments]

    );


    // Resolve Parent Treatment

    const parentTreatmentInfo = useMemo(

        () => resolveParentTreatment(
            selectedTreatment,
            allTreatments
        ),

        [selectedTreatment, allTreatments]

    );


    // Related Doctors

    const relatedDoctors = useMemo(

        () => selectedTreatment?.relatedDoctors ?? [],

        [selectedTreatment?.relatedDoctors]

    );


    // Dynamic Section Navigation

    const sectionLinks = useMemo(

        () => buildTreatmentSectionLinks(
            selectedTreatment,
            subTreatments.length,
            relatedDoctors.length
        ),

        [
            selectedTreatment,
            subTreatments.length,
            relatedDoctors.length,
        ]

    );


    // Expose Treatment Details

    return {
        slug,
        selectedTreatment,
        isLoadingDetail,
        error,
        subTreatments,
        parentTreatmentInfo,
        relatedDoctors,
        sectionLinks,
    };

};

export default useTreatmentDetails;