import { Link } from "react-router-dom";

import SEO from "@/components/SEO";
import ConsultationForm from "@/components/ConsultationModal";

import {
    Dialog,
    DialogContent,
} from "@/components/ui/dialog";

// Hooks
import { useSubTreatmentDetails } from "@/features/sub-treatment-details/hooks/useSubTreatmentDetails";
import { useSubTreatmentActions } from "@/features/sub-treatment-details/hooks/useSubTreatmentActions";
import { useSubTreatmentDoctors } from "@/features/sub-treatment-details/hooks/useSubtreatmentDoctors";
import { useSubTreatmentFAQs } from "@/features/sub-treatment-details/hooks/useSubTreatmentFAQs";

// Components
import SubTreatmentHero from "@/features/sub-treatment-details/components/SubTreatmentHero";
// import SubTreatmentMetrics from "@/features/sub-treatment-details/components/SubTreatmentMetrics";
import SubTreatmentOverview from "@/features/sub-treatment-details/components/SubTreatmentOverview";
import SubTreatmentProcedures from "@/features/sub-treatment-details/components/SubTreatmentProcedures";
import TreatmentSpecialists from "@/features/treatment-details/components/TreatmentSpecialists";
import SubTreatmentFAQs from "@/features/sub-treatment-details/components/SubTreatmentFAQs";
import SubTreatmentSiblings from "@/features/sub-treatment-details/components/SubTreatmentSiblings";
import SubTreatmentEstimateCard from "@/features/sub-treatment-details/components/SubTreatmentEstimateCard";
// import SubTreatmentParentCard from "@/features/sub-treatment-details/components/SubTreatmentParentCard";

// Constants
import { SUB_TREATMENT_ERRORS } from "@/features/sub-treatment-details/SubTreatment.constants";
import SubTreatmentChildTreatments from "@/features/sub-treatment-details/components/SubTreatmentChildTreatments";

const SubTreatmentDetailPage = () => {

    // Treatment details and hierarchy
    const {
        activeItem,
        isLoading,
        loadError,

        isChildLevel,
        childTreatments,

        rootParentInfo,
        siblingTreatments,
        midSubParentInfo,
        rootParentDetail,
        immediateParentDetail,

        immediateParentTitle,
        immediateParentHref,

        heroImageSrc,

    } = useSubTreatmentDetails();

    const {
        openFaqIndex,
        handleToggleFaq,
    } = useSubTreatmentFAQs();

    const { resolvedDoctors } = useSubTreatmentDoctors({
        activeItem,
        immediateParentDetail,
        rootParentDetail,
        immediateParentTitle,
    });

    // Treatment actions
    const {
        isModalOpen,
        setIsModalOpen,

        handleBack,
        handleOpenConsult,
        handleCloseConsult,
        handleWhatsApp,

    } = useSubTreatmentActions({
        activeItem,
        immediateParentHref,
    });

    // Temporary loading state
    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-sm font-medium text-slate-500">
                    Loading treatment details...
                </p>
            </div>
        );
    }

    // Temporary error state
    if (loadError || !activeItem) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">

                <h1 className="text-xl font-bold text-slate-900">
                    Procedure Details Unavailable
                </h1>

                <p className="text-sm text-slate-600">
                    {loadError || SUB_TREATMENT_ERRORS.NOT_FOUND}
                </p>

                <Link
                    to={immediateParentHref || "/treatments"}
                    className="rounded-xl bg-[#C81018] px-5 py-2.5 text-sm font-bold text-white"
                >
                    Back to {immediateParentTitle}
                </Link>

            </div>
        );
    }

    return (
        <Dialog
            open={isModalOpen}
            onOpenChange={setIsModalOpen}
        >

            <SEO
                title={`${activeItem.title} — ${immediateParentTitle} | Veramed Health Solutions`}
                description={activeItem.shortDescription}
            />

            <main className="min-h-screen bg-[#F4F7FA] pb-[env(safe-area-inset-bottom)] font-sans text-slate-900">

                {/* 1. Hero Section */}
                <SubTreatmentHero
                    treatment={activeItem}
                    heroImageSrc={heroImageSrc}
                    rootParentInfo={rootParentInfo}
                    midSubParentInfo={midSubParentInfo}
                    isChildLevel={isChildLevel}
                    onBack={handleBack}
                    onConsult={handleOpenConsult}
                    onWhatsApp={handleWhatsApp}
                />

                {/* 2. Treatment Metrics */}
                {/* <SubTreatmentMetrics
                    treatment={activeItem}
                /> */}


                {/* 3. Treatment Overview */}
                <SubTreatmentOverview
                    treatment={activeItem}
                    immediateParentTitle={immediateParentTitle}
                />

                {/* 4. Child Treatments */}
                {!isChildLevel && childTreatments.length > 0 && (
                    <SubTreatmentChildTreatments
                        parentSlug={rootParentInfo.slug}
                        subTreatment={activeItem}
                        childTreatments={childTreatments}
                    />
                )}


                {/* 5. Treatment Procedures */}
                <SubTreatmentProcedures
                    procedures={activeItem.procedures}
                />


                {/* 6. Treatment Specialists */}
                <TreatmentSpecialists
                    treatment={activeItem}
                    doctors={resolvedDoctors}
                    onConsult={handleOpenConsult}
                    onWhatsApp={handleWhatsApp}
                />


                {/* 7. Travel Checklist */}


                {/* 8. Treatment FAQs */}
                <SubTreatmentFAQs
                    faqs={
                        activeItem.faqs?.length
                            ? activeItem.faqs
                            : immediateParentDetail?.faqs?.length
                                ? immediateParentDetail.faqs
                                : (rootParentDetail?.faqs ?? [])
                    }
                    openFaqIndex={openFaqIndex}
                    onToggleFaq={handleToggleFaq}
                />


                {/* 9. Sibling Treatments */}
                <SubTreatmentSiblings
                    siblingTreatments={siblingTreatments}
                    immediateParentTitle={immediateParentTitle}
                    immediateParentHref={immediateParentHref}
                />


                {/* 10. Treatment Sidebar */}
                <SubTreatmentEstimateCard
                    treatment={activeItem}
                    onConsult={handleOpenConsult}
                    onWhatsApp={handleWhatsApp}
                />

            </main>

            {/* Consultation Modal */}
            <DialogContent className="max-w-[94vw] overflow-hidden rounded-2xl border-none p-0 sm:max-w-[480px]">

                <ConsultationForm
                    initialMessage={`Requesting hospital quote for ${activeItem.title}`}
                    onSuccess={handleCloseConsult}
                />

            </DialogContent>

        </Dialog>
    );
};

export default SubTreatmentDetailPage;