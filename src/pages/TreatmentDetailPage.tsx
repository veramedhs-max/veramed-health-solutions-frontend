import { Navigate } from "react-router-dom";
import { Dialog } from "@/components/ui/dialog";
import SEO from "@/components/SEO";
import useTreatmentDetails from "@/features/treatment-details/hooks/useTreatmentDetails";
import useTreatmentConsultation from "@/features/treatment-details/hooks/useTreatmentConsultation";

import TreatmentDetailSkeleton from "@/features/treatment-details/components/TreatmentDetailSkeleton";
import TreatmentNotFound from "@/features/treatment-details/components/TreatmentNotFound";
import TreatmentHero from "@/features/treatment-details/components/TreatmentHero";
import TreatmentSnapshot from "@/features/treatment-details/components/TreatmentSnapshot";
import TreatmentSectionNav from "@/features/treatment-details/components/TreatmentSectionNav";
import TreatmentOverview from "@/features/treatment-details/components/TreatmentOverview";
import SubTreatmentsSection from "@/features/treatment-details/components/SubTreatmentsSection";
import TreatmentProcedures from "@/features/treatment-details/components/TreatmentProcedures";
import TreatmentSpecialists from "@/features/treatment-details/components/TreatmentSpecialists";
import PatientJourney from "@/features/treatment-details/components/PatientJourney";
import TreatmentFAQs from "@/features/treatment-details/components/TreatmentFAQs";
import TreatmentSidebar from "@/features/treatment-details/components/TreatmentSidebar";
import TreatmentMobileActions from "@/features/treatment-details/components/TreatmentMobileActions";
import TreatmentConsultationModal from "@/features/treatment-details/components/TreatmentConsultationModal";


const TreatmentDetailPage = () => {

    const {
        slug,
        selectedTreatment,
        isLoadingDetail,
        error,
        subTreatments,
        parentTreatmentInfo,
        relatedDoctors,
        sectionLinks,
    } = useTreatmentDetails();
    const {
        isModalOpen,
        setIsModalOpen,
        openConsultation,
        closeConsultation,
        handleWhatsApp,
    } = useTreatmentConsultation(selectedTreatment);

    if (isLoadingDetail) {
        return <TreatmentDetailSkeleton />;

    }

    if (error || !selectedTreatment) {
        return <TreatmentNotFound error={error} />;

    }

    if (parentTreatmentInfo && selectedTreatment.slug === slug) {

        return (
            <Navigate
                to={`/treatments/${parentTreatmentInfo.slug}/${selectedTreatment.slug}`}
                replace
            />
        );

    }


    return (
        <Dialog
            open={isModalOpen}
            onOpenChange={setIsModalOpen}
        >

            {/* SEO */}

            <SEO
                title={`${selectedTreatment.title} | Veramed Health Solutions`}
                description={selectedTreatment.shortDescription}
            />


            <main className="min-h-screen bg-[#F4F7FA] text-slate-900 pb-28 md:pb-16 font-sans">


                {/* 01. Treatment Hero */}

                <TreatmentHero
                    treatment={selectedTreatment}
                    onConsult={openConsultation}
                    onWhatsApp={handleWhatsApp}
                />


                {/* 02. Clinical Snapshot */}

                <TreatmentSnapshot
                    treatment={selectedTreatment}
                />


                {/* 03. Section Navigation */}

                <TreatmentSectionNav
                    sections={sectionLinks}
                />


                {/* 04. Main Content Layout */}

                <div className="max-w-6xl mx-auto px-0 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-6 items-start">


                    {/* Left Main Content */}

                    <div className="lg:col-span-8 space-y-3.5 sm:space-y-5">


                        {/* Clinical Overview */}

                        <TreatmentOverview
                            overview={selectedTreatment.overview}
                        />


                        {/* Specialized Sub-Treatments */}

                        <SubTreatmentsSection
                            treatment={selectedTreatment}
                            subTreatments={subTreatments}
                        />


                        {/* Procedures Included */}

                        <TreatmentProcedures
                            procedures={selectedTreatment.procedures}
                        />


                        {/* Related Specialists */}

                        <TreatmentSpecialists
                            treatment={selectedTreatment}
                            doctors={relatedDoctors}
                            onConsult={openConsultation}
                            onWhatsApp={handleWhatsApp}
                        />


                        {/* International Patient Journey */}

                        <PatientJourney />


                        {/* Frequently Asked Questions */}

                        <TreatmentFAQs
                            faqs={selectedTreatment.faqs}
                        />


                    </div>


                    {/* Right Sticky Sidebar */}

                    <TreatmentSidebar
                        treatment={selectedTreatment}
                        onConsult={openConsultation}
                        onWhatsApp={handleWhatsApp}
                    />


                </div>


                {/* 05. Sticky Mobile Actions */}

                <TreatmentMobileActions
                    onConsult={openConsultation}
                    onWhatsApp={handleWhatsApp}
                />


            </main>

            <TreatmentConsultationModal
                onSuccess={closeConsultation}
            />

        </Dialog>
    );
};

export default TreatmentDetailPage;