import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import MobileFooter from "@/components/mobile/MobileFooter";
import SEO from "@/components/SEO";
import {
  COMPANY_SECTION_NAV,
  COMPANY_SECTION_SEO,
  CompanyAboutSection,
  CompanyContactSection,
  CompanySectionNav,
  CompanyWhyChooseSection,
  type CompanySectionId,
} from "@/features/company";

interface MobileCompanyPageProps {
  initialSection?: CompanySectionId;
}

const SECTION_IDS: readonly CompanySectionId[] = [
  "about",
  "why-choose-us",
  "contact",
];

const MobileCompanyPage = ({
  initialSection = "about",
}: MobileCompanyPageProps) => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] =
    useState<CompanySectionId>(initialSection);

  const isProgrammaticScrollRef = useRef(false);
  const scrollResetTimerRef = useRef<number | null>(null);
  const internalNavSectionRef = useRef<CompanySectionId | null>(null);

  const scrollToSection = useCallback(
    (sectionId: CompanySectionId, behavior: ScrollBehavior = "smooth") => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const effectiveBehavior: ScrollBehavior = prefersReducedMotion
        ? "instant"
        : behavior;

      isProgrammaticScrollRef.current = true;
      if (scrollResetTimerRef.current !== null) {
        window.clearTimeout(scrollResetTimerRef.current);
      }

      if (sectionId === "about") {
        window.scrollTo({ top: 0, behavior: effectiveBehavior });
      } else {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({
          behavior: effectiveBehavior,
          block: "start",
        });
      }

      scrollResetTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 650);
    },
    []
  );

  // Sync section scroll whenever the matched route's initialSection changes
  useEffect(() => {
    if (internalNavSectionRef.current === initialSection) {
      internalNavSectionRef.current = null;
      return;
    }

    setActiveSection(initialSection);

    const rafId = window.requestAnimationFrame(() => {
      scrollToSection(
        initialSection,
        initialSection === "about" ? "instant" : "smooth"
      );
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [initialSection, scrollToSection]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (scrollResetTimerRef.current !== null) {
        window.clearTimeout(scrollResetTimerRef.current);
      }
    };
  }, []);

  // Track currently visible section while user scrolls
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScrollRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const matchedId = visible[0].target.id as CompanySectionId;
          if (SECTION_IDS.includes(matchedId)) {
            setActiveSection(matchedId);
          }
        }
      },
      {
        rootMargin: "-130px 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSelectSection = useCallback(
    (sectionId: CompanySectionId) => {
      setActiveSection(sectionId);
      scrollToSection(sectionId, "smooth");

      const targetRoute = COMPANY_SECTION_NAV.find(
        (item) => item.id === sectionId
      )?.route;

      if (targetRoute) {
        internalNavSectionRef.current = sectionId;
        navigate(targetRoute, {
          replace: true,
          state: { skipScrollToTop: true },
        });
      }
    },
    [navigate, scrollToSection]
  );

  const seoMeta = COMPANY_SECTION_SEO[activeSection];

  return (
    <div className="min-h-screen w-full bg-[#F4F7F8] text-[#0F2942] font-sans">
      <SEO
        title={seoMeta.title}
        description={seoMeta.description}
        keywords="Veramed Health Solutions, about Veramed, why choose Veramed, medical tourism India, contact Veramed Gurugram, international patient care India"
        canonical={seoMeta.canonical}
        ogType="website"
        schemaType="MedicalOrganization"
      />

      {/* <CompanySectionNav
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      /> */}

      <CompanySectionNav
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />

      <main>
        <CompanyAboutSection onNavigateSection={handleSelectSection} />
        {/* <CompanyWhyChooseSection onNavigateSection={handleSelectSection} />
        <CompanyContactSection /> */}
      </main>

      <MobileFooter />
    </div>
  );
};

export default MobileCompanyPage;
