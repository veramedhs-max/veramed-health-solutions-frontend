import SEO from "@/components/SEO";
import MobileHero from "@/components/mobile/MobileHero";
import MobileDoctorShowcase from "@/components/mobile/MobileDoctorShowcase";
import MobileSpecialists from "@/components/mobile/MobileSpecialists";
import MobilePatientGallery from "@/components/mobile/MobilePatientGallery";
import MobileTreatments from "@/components/mobile/MobileTreatments";
import MobileHospitals from "@/components/mobile/MobileHospitals";
import MobilePatientStories from "@/components/mobile/MobilePatientStories";
import MobileFooter from "@/components/mobile/MobileFooter";

const MobileIndex = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Veramed Health Solutions: Medical Tourism, Global Healthcare"
        description="Veramed Health Solutions delivers expert Medical tourism, Global healthcare Treatment planning, and seamless access with trusted international partners."
        keywords="Medical Tourism, Treatment Planning, global healthcare, international treatment, medi tours, patients overseas, hospital abroad, hospital selection, visa travel, health tourism, health medical tourism, Veramed Health Solutions"
        canonical="https://veramedhealthsolutions.com"
        ogType="website"
        schemaType="MedicalOrganization"
      />

      {/* --- Mobile Page Content --- */}
      <MobileHero />
      <MobileDoctorShowcase />
      <MobileHospitals />
      <MobileSpecialists />
      <MobileTreatments />
      <MobilePatientGallery />
      <MobilePatientStories />
      <MobileFooter />
    </div>
  );
};

export default MobileIndex;
