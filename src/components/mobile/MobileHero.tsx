import {
  lazy,
  Suspense,
  useCallback,
  useState,
} from 'react';
import {
  CalendarCheck,
  ChevronRight,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import HeroSearchForm from '@/features/hero/components/HeroSearchForm';
import HeroVideo from '@/features/hero/components/HeroVideo';
import QuickConnectGrid from '@/features/hero/components/QuickConnectGrid';
import ValuePillarsRow from '@/features/hero/components/ValuePillarsRow';
import type {
  FeaturePillarId,
  HeroSectionMobProps,
  SupportChannelId,
} from '@/features/hero/hero.types';
import { openSupportChannel } from '@/features/hero/hero.utils';
import { useSpecialistSearchStore } from '@/store/specialistSearchStore';

export type { FeaturePillarId, HeroSectionMobProps, SupportChannelId };

const ConsultationForm = lazy(
  () => import('@/components/ConsultationModal')
);

export default function HeroSectionMob({
  videoRef,
  contentRef,
  onPlanTreatment,
  onContactUs,
  onChannelSelect,
  onSearch,
}: HeroSectionMobProps) {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationInitialMessage, setConsultationInitialMessage] =
    useState<string>();
  const setSpecialistSearchQuery = useSpecialistSearchStore(
    (state) => state.setSearchQuery
  );

  const openConsultationOr = useCallback((callback?: () => void) => {
    if (callback) {
      callback();
      return;
    }
    setConsultationInitialMessage(undefined);
    setIsConsultationOpen(true);
  }, []);

  const handleSearchSubmit = useCallback(
    (normalizedQuery: string) => {
      if (onSearch) {
        onSearch(normalizedQuery);
        return;
      }

      setSpecialistSearchQuery(normalizedQuery);

      const specialistsSection =
        document.getElementById('specialists');

      if (specialistsSection) {
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;

        specialistsSection.scrollIntoView({
          behavior: prefersReducedMotion ? 'instant' : 'smooth',
          block: 'start',
        });

        return;
      }

      setConsultationInitialMessage(
        `Looking for: ${normalizedQuery}`
      );

      setIsConsultationOpen(true);
    },
    [onSearch, setSpecialistSearchQuery]
  );

  const handleChannelClick = useCallback(
    (channelId: SupportChannelId) => {
      if (onChannelSelect) {
        onChannelSelect(channelId);
        return;
      }
      openSupportChannel(channelId);
    },
    [onChannelSelect]
  );

  return (
    <Dialog open={isConsultationOpen} onOpenChange={setIsConsultationOpen}>
      <section
        aria-label="International Patient Care Services in India"
        className="relative flex flex-col w-full min-h-[calc(100dvh_-_4rem_-_env(safe-area-inset-top))] bg-white pt-0 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-[#0F2942] font-sans overflow-x-hidden"
      >
        <HeroVideo videoRef={videoRef} />

        <div
          ref={contentRef}
          className="flex-1 flex flex-col justify-evenly gap-2 px-3.5 pt-2"
        >
          {/* Editorial Headline (Centered) & Subtitle (Full-Width Left-Aligned) */}
          <div className="w-full">
            <h1 className="w-full text-center font-serif text-[clamp(20px,5.8vw,25px)] leading-[1.16] font-bold tracking-tight">
              International Patient Care Services{' '}
              <span className="relative inline-block whitespace-nowrap text-[#C81018]">
                in India
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 10"
                  preserveAspectRatio="none"
                  className="absolute -bottom-0.5 left-0 w-full h-1.5 text-[#C81018]"
                >
                  <path
                    d="M2 7 Q 60 1 118 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-1 w-full p-1 text-left text-[11.5px] leading-[1.32] text-slate-600 font-medium">
              Your Trusted Healthcare Concierge for World-Class Treatment in
              India
            </p>
          </div>

          {/* 4 Value Pillars */}
          <ValuePillarsRow />

          {/* Search Pill Bar */}
          <HeroSearchForm onSearch={handleSearchSubmit} />

          {/* Stacked Full-Width CTA Buttons */}
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => openConsultationOr(onPlanTreatment)}
              className="w-full min-h-11 px-3.5 rounded-full bg-gradient-to-r from-[#C80E16] via-[#D9141C] to-[#B00A11] text-white font-bold text-[12.5px] flex items-center justify-between shadow-[0_6px_14px_-4px_rgba(200,14,22,0.48)] hover:brightness-105 active:scale-[0.99] transition-[transform,scale,filter,background-color] duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C80E16] focus-visible:ring-offset-1"
            >
              <CalendarCheck
                aria-hidden="true"
                className="w-4 h-4 shrink-0"
              />

              <span>Book a Free Consultation</span>

              <ChevronRight
                aria-hidden="true"
                className="w-4 h-4 shrink-0"
              />
            </button>

            <button
              type="button"
              onClick={() => openConsultationOr(onContactUs)}
              className="w-full min-h-11 px-3.5 rounded-full bg-[#128C7E] text-white hover:bg-[#10796D] font-bold text-[12.5px] flex items-center justify-between shadow-sm active:scale-[0.99] transition-[transform,scale,filter,background-color] duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C80E16] focus-visible:ring-offset-1"
            >
              <FileText
                aria-hidden="true"
                className="w-4 h-4 shrink-0"
              />

              <span>Get Treatment Estimate</span>

              <ChevronRight
                aria-hidden="true"
                className="w-4 h-4 shrink-0"
              />
            </button>
          </div>

          {/* Quick-Connect Channel Grid */}
          <QuickConnectGrid onChannelClick={handleChannelClick} />

          {/* Bottom Credibility Banner */}
          <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#F4F6FA] border border-slate-200/80">
            <ShieldCheck
              aria-hidden="true"
              className="w-3.5 h-3.5 text-[#C81018] shrink-0"
            />
            <p className="text-[9.5px] font-semibold leading-[1.25] text-center">
              13+ Years of Experience <span className="text-slate-400">|</span>{' '}
              Trusted Hospital Network <span className="text-slate-400">|</span>{' '}
              End-to-End Patient Assistance
            </p>
          </div>
        </div>
      </section>

      {isConsultationOpen && (
        <DialogContent className="sm:max-w-[480px] max-w-[94vw] rounded-2xl p-0 border-none overflow-hidden">
          <Suspense
            fallback={
              <div
                role="status"
                className="flex min-h-[250px] flex-col items-center justify-center gap-3"
              >
                <div
                  aria-hidden="true"
                  className="h-8 w-8 rounded-full border-2 border-slate-200 border-t-[#C81018] motion-safe:animate-spin"
                />

                <p className="text-sm font-medium text-slate-600">
                  Loading consultation form...
                </p>
              </div>
            }
          >
            <ConsultationForm
              initialMessage={consultationInitialMessage}
              onSuccess={() => setIsConsultationOpen(false)}
            />
          </Suspense>
        </DialogContent>
      )}
    </Dialog>
  );
}
