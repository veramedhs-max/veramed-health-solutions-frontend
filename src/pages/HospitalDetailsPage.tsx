import { useCallback, useState } from "react";
import { useParams } from "react-router-dom";

import ConsultationForm from "@/components/ConsultationModal";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import HospitalDetailsCertificates from "@/features/hospitals/details/components/HospitalDetailsCertificates";
import HospitalDetailsCTA from "@/features/hospitals/details/components/HospitalDetailsCTA";
import HospitalDetailsDoctors from "@/features/hospitals/details/components/HospitalDetailsDoctors";
import HospitalDetailsError from "@/features/hospitals/details/components/HospitalDetailsError";
import HospitalDetailsHero from "@/features/hospitals/details/components/HospitalDetailsHero";
import HospitalDetailsNotFound from "@/features/hospitals/details/components/HospitalDetailsNotFound";
import HospitalDetailsOverview from "@/features/hospitals/details/components/HospitalDetailsOverview";
import HospitalDetailsSkeleton from "@/features/hospitals/details/components/HospitalDetailsSkeleton";
import { useHospitalDetails } from "@/features/hospitals/details/hooks/useHospitalDetails";

const DEFAULT_WHATSAPP_NUMBER = "919953306560";

const RAW_API_ORIGIN = (import.meta.env.VITE_API_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

const HOSPITAL_API_BASE_URL = RAW_API_ORIGIN.endsWith("/api/v1/veramed")
  ? RAW_API_ORIGIN
  : `${RAW_API_ORIGIN}/api/v1/veramed`;

const HospitalDetailsPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [isConsultOpen, setIsConsultOpen] = useState(false);

  const {
    hospital,
    isLoading,
    isNotFound,
    error,
    overviewText,
    isOverviewExpanded,
    canExpandOverview,
    handleToggleOverview,
    visibleDoctors,
    totalDoctors,
    hasMoreDoctors,
    isShowingAllDoctors,
    handleToggleDoctors,
    certificates,
    handleRetry,
  } = useHospitalDetails({
    apiBaseUrl: HOSPITAL_API_BASE_URL,
    slug,
  });

  const handleOpenConsult = useCallback(() => {
    setIsConsultOpen(true);
  }, []);

  const handleCloseConsult = useCallback(() => {
    setIsConsultOpen(false);
  }, []);

  const handleWhatsApp = useCallback(() => {
    if (!hospital) return;

    const rawPhone =
      hospital.doctors.find((d) => d.whatsappNumber)?.whatsappNumber ??
      DEFAULT_WHATSAPP_NUMBER;
    const cleanPhone = rawPhone.replace(/\D/g, "") || DEFAULT_WHATSAPP_NUMBER;
    const text = `Hello Veramed Health Solutions, I would like a free medical opinion and treatment estimate for ${hospital.name}.`;

    window.open(
      `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }, [hospital]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#F6F8FA]">
        <HospitalDetailsSkeleton />
      </main>
    );
  }

  if (isNotFound) {
    return (
      <main className="min-h-screen bg-[#F6F8FA]">
        <HospitalDetailsNotFound />
      </main>
    );
  }

  if (error || !hospital) {
    return (
      <main className="min-h-screen bg-[#F6F8FA]">
        <HospitalDetailsError onRetry={handleRetry} />
      </main>
    );
  }



  return (
    <Dialog open={isConsultOpen} onOpenChange={setIsConsultOpen}>
      <main className="min-h-screen bg-[#F6F8FA] pb-10 md:pb-14">
        <HospitalDetailsHero
          hospital={hospital}
          totalDoctors={totalDoctors}
          onConsult={handleOpenConsult}
          onWhatsApp={handleWhatsApp}
        />

        <div className="mx-auto max-w-[1280px] space-y-2.5 py-2.5 sm:space-y-5 sm:px-6 sm:py-6 md:space-y-6 md:py-8 lg:px-8">
          <HospitalDetailsOverview
            hospitalName={hospital.name}
            overviewText={overviewText}
            fullOverview={hospital.overview}
            isOverviewExpanded={isOverviewExpanded}
            canExpandOverview={canExpandOverview}
            onToggleOverview={handleToggleOverview}
          />

          <HospitalDetailsCertificates certificates={certificates} />

          <HospitalDetailsDoctors
            visibleDoctors={visibleDoctors}
            totalDoctors={totalDoctors}
            hasMoreDoctors={hasMoreDoctors}
            isShowingAllDoctors={isShowingAllDoctors}
            onToggleDoctors={handleToggleDoctors}
          />

          <div className="px-4 pt-1.5 sm:px-0 sm:pt-0">
            <HospitalDetailsCTA
              onConsultation={handleOpenConsult}
              onWhatsApp={handleWhatsApp}
            />
          </div>
        </div>
      </main>

      <DialogContent className="max-w-[94vw] overflow-hidden rounded-2xl border-none p-0 sm:max-w-[480px]">
        <ConsultationForm
          initialMessage={`I would like a free medical opinion and treatment estimate at ${hospital.name}.`}
          onSuccess={handleCloseConsult}
        />
      </DialogContent>


    </Dialog>
  );
};

export default HospitalDetailsPage;
