import { lazy, memo, Suspense, useCallback, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  MessageCircle,
  Plane,
  Stethoscope,
} from "lucide-react";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import heroVisual from "@/assets/image.png";
import {
  ABOUT_SPECIALTIES,
  ABOUT_TRUST_METRICS,
  COMPANY_CONTACT,
  CORE_VALUES,
  INTERNATIONAL_SERVICE_GROUPS,
  PARTNER_HOSPITALS,
} from "../company.data";

const ConsultationForm = lazy(
  () => import("@/components/ConsultationModal")
);

type ServiceTabKey = keyof typeof INTERNATIONAL_SERVICE_GROUPS;

const SectionEyebrow = ({ label }: { label: string }) => (
  <div className="flex items-center gap-2">
    <span aria-hidden="true" className="h-[2px] w-5 rounded-full bg-[#C81018]" />
    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
      {label}
    </span>
  </div>
);

const CompanyAboutSection = memo(function CompanyAboutSection() {
  const [serviceTab, setServiceTab] = useState<ServiceTabKey>("clinical");
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const activeServices = INTERNATIONAL_SERVICE_GROUPS[serviceTab].items;

  const handleFreeOpinionClick = useCallback(() => {
    setIsConsultationOpen(true);
  }, []);

  const handleConsultClick = useCallback(() => {
    const encoded = encodeURIComponent(COMPANY_CONTACT.WHATSAPP_DEFAULT_TEXT);
    window.open(
      `https://wa.me/${COMPANY_CONTACT.WHATSAPP_NUMBER}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  }, []);

  return (
    <Dialog open={isConsultationOpen} onOpenChange={setIsConsultationOpen}>
      <section
        id="about"
        aria-labelledby="mobile-about-heading"
        className="scroll-mt-[7.5rem] bg-white text-[#0F2942]"
      >
        {/* ───────────── 1. Clean Editorial Hero ───────────── */}
        <div className="mx-auto max-w-lg px-5 pt-6 pb-8">
          <SectionEyebrow label="International Medical Tourism · India" />

          <h1
            id="mobile-about-heading"
            className="mt-3 font-serif text-[clamp(26px,7.2vw,32px)] font-bold leading-[1.15] tracking-tight text-[#0F2942]"
          >
            World-Class Medical Treatment in India,{" "}
            <span className="text-[#C81018]">Guided With Care.</span>
          </h1>

          <p className="mt-3 text-[13.5px] leading-[1.65] text-slate-600">
            Your trusted partner for healthcare in India — connecting
            international patients with leading hospitals, experienced doctors,
            clear treatment estimates, and end-to-end medical travel support.
          </p>

          {/* Primary Action Row */}
          <div className="mt-5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleFreeOpinionClick}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#C81018] px-3.5 py-2.5 text-[12.5px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(200,16,24,0.55)] transition-all hover:bg-[#AE0D14] active:scale-[0.98]"
            >
              <span>Free Medical Opinion</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleConsultClick}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[12.5px] font-bold text-[#0F2942] transition-colors hover:bg-slate-50 active:scale-[0.98]"
            >
              <MessageCircle
                size={14}
                aria-hidden="true"
                className="text-[#128C7E]"
              />
              <span>Consult</span>
            </button>
          </div>

          {/* Clean Visual Frame (No Competing Corner Badges) */}
          <figure className="relative mt-6 overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200/80">
            <img
              src={heroVisual}
              alt="Veramed Health Solutions international patient coordination in India"
              className="aspect-[16/10] w-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1F33]/80 via-[#0B1F33]/25 to-transparent"
            />
            <figcaption className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-[11px] font-medium text-white/95">
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  size={12}
                  aria-hidden="true"
                  className="text-emerald-400 shrink-0"
                />
                <span>Gurugram, Delhi NCR · India</span>
              </span>
              <span className="font-semibold text-white/80">Est. 2016</span>
            </figcaption>
          </figure>

          {/* Architectural Hairline Metric Strip */}
          <dl className="mt-6 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-4">
            {ABOUT_TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="px-2 text-center">
                <dd className="font-serif text-[20px] font-bold leading-none text-[#0F2942]">
                  {metric.value}
                </dd>
                <dt className="mt-1.5 text-[10.5px] font-medium leading-tight text-slate-500">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* ───────────── 2. Our Story (Soft Surface) ───────────── */}
        <div className="border-t border-slate-200/75 bg-[#F6F9F9]">
          <div className="mx-auto max-w-lg px-5 py-9">
            <SectionEyebrow label="Our Story" />

            <h2 className="mt-2.5 font-serif text-[22px] font-bold leading-[1.25] tracking-tight text-[#0F2942]">
              Connecting Patients Worldwide to Quality Healthcare in India
            </h2>

            <div className="mt-3.5 space-y-3 text-[13.5px] leading-[1.7] text-slate-600">
              <p>
                Founded in{" "}
                <strong className="font-semibold text-[#0F2942]">2016</strong> by{" "}
                <strong className="font-semibold text-[#0F2942]">
                  Mr. Shah Fahad
                </strong>
                , Veramed Health Solutions was established to make medical
                treatment in India accessible, transparent, and well-organised for
                international families.
              </p>

              <p>
                We assist patients from{" "}
                <strong className="font-semibold text-[#0F2942]">
                  Africa, CIS countries, the Middle East, Europe
                </strong>{" "}
                and worldwide — simplifying hospital selection, doctor opinions,
                cost estimates, and medical travel from start to recovery.
              </p>
            </div>

            {/* Quiet Specialty Focus Strip */}
            <div className="mt-5 border-t border-slate-200/80 pt-4">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Key Specialities Coordinated
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {ABOUT_SPECIALTIES.map((specialty) => (
                  <li
                    key={specialty}
                    className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2942]"
                  >
                    {specialty}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ───────────── 3. Founder & Leadership ───────────── */}
        <div className="border-t border-slate-200/75 bg-white">
          <div className="mx-auto max-w-lg px-5 py-9">
            <figure className="rounded-3xl bg-gradient-to-br from-[#C81018] via-[#B50D15] to-[#8F0810] p-6 text-white shadow-[0_18px_36px_-18px_rgba(181,13,21,0.55)]">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-rose-100/90">
                Founder &amp; Leadership
              </span>

              <blockquote className="mt-3.5 font-serif text-[16.5px] leading-[1.6] text-white">
                “When a family travels thousands of miles for medical treatment,
                they deserve honest guidance, transparent information, and a
                partner who stands beside them throughout their healthcare
                journey.”
              </blockquote>

              <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-white/20 pt-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white font-serif text-[14px] font-bold text-[#B50D15] shadow-xs"
                  >
                    SF
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-bold text-white">
                      Mr. Shah Fahad
                    </p>
                    <p className="truncate text-[11px] text-rose-100/90">
                      Founder, Veramed Health Solutions
                    </p>
                  </div>
                </div>

                <Link
                  to="/meet-out-team"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/35 bg-white/10 px-3 py-1.5 text-[11.5px] font-semibold text-white transition-colors hover:bg-white hover:text-[#B50D15]"
                >
                  <span>Our Team</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* ───────────── 4. Mission & 6 Core Values ───────────── */}
        <div className="border-t border-slate-200/75 bg-[#F6F9F9]">
          <div className="mx-auto max-w-lg px-5 py-9">
            <SectionEyebrow label="Mission & Values" />

            <h2 className="mt-2.5 font-serif text-[22px] font-bold leading-[1.25] tracking-tight text-[#0F2942]">
              Making Quality Healthcare in India Accessible Worldwide
            </h2>

            <p className="mt-2.5 text-[13px] leading-[1.65] text-slate-600">
              We help international patients access suitable, affordable, and
              quality treatment through reliable hospital coordination and
              personalised care.
            </p>

            {/* Clean 2-Column Value Grid */}
            <ol className="mt-5 grid grid-cols-2 gap-2.5">
              {CORE_VALUES.map((item, idx) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-3.5"
                >
                  <span className="font-serif text-[12px] font-bold text-[#128C7E]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-[13px] font-bold leading-snug text-[#0F2942]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11.5px] leading-[1.5] text-slate-600">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ───────────── 5. International Patient Services (2-Tab Switcher) ───────────── */}
        <div className="border-t border-slate-200/75 bg-white">
          <div className="mx-auto max-w-lg px-5 py-9">
            <SectionEyebrow label="International Patient Services" />

            <h2 className="mt-2.5 font-serif text-[22px] font-bold leading-[1.25] tracking-tight text-[#0F2942]">
              Complete Medical Tourism Assistance in India
            </h2>

            {/* Segmented Switcher — Keeps All 13 Services Crisp & Scannable */}
            <div
              role="tablist"
              aria-label="Service categories"
              className="mt-4 grid grid-cols-2 gap-1 rounded-xl border border-slate-200/80 bg-[#F4F7F8] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={serviceTab === "clinical"}
                onClick={() => setServiceTab("clinical")}
                className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-3 text-[12px] font-bold transition-all ${serviceTab === "clinical"
                  ? "bg-white text-[#0F2942] shadow-xs"
                  : "text-slate-500 hover:text-[#0F2942]"
                  }`}
              >
                <Stethoscope
                  size={14}
                  aria-hidden="true"
                  className={
                    serviceTab === "clinical" ? "text-[#C81018]" : "text-slate-400"
                  }
                />
                <span>Medical Care (6)</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={serviceTab === "travel"}
                onClick={() => setServiceTab("travel")}
                className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-3 text-[12px] font-bold transition-all ${serviceTab === "travel"
                  ? "bg-white text-[#0F2942] shadow-xs"
                  : "text-slate-500 hover:text-[#0F2942]"
                  }`}
              >
                <Plane
                  size={14}
                  aria-hidden="true"
                  className={
                    serviceTab === "travel" ? "text-[#128C7E]" : "text-slate-400"
                  }
                />
                <span>Travel &amp; Support (7)</span>
              </button>
            </div>

            <ul className="mt-4 divide-y divide-slate-100 border-y border-slate-200/80">
              {activeServices.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-3 py-3 text-[13px] font-medium text-[#0F2942]"
                >
                  <Check
                    size={15}
                    strokeWidth={2.4}
                    aria-hidden="true"
                    className="shrink-0 text-[#128C7E]"
                  />
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            {/* Compact Accredited Hospitals Footer Row */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Accredited Hospital Network
                </p>
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-1 text-[12px] font-bold text-[#128C7E]"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {PARTNER_HOSPITALS.map((hospital) => (
                  <div
                    key={hospital.name}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#FAFBFB] px-3 py-2.5"
                  >
                    <p className="text-[12px] font-bold leading-snug text-[#0F2942]">
                      {hospital.name}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-1 text-[10px]">
                      <span className="text-slate-500">{hospital.city}</span>
                      <span className="font-bold text-[#0E6B60]">
                        {hospital.accreditation}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
              initialMessage="Requesting a Free Medical Opinion"
              onSuccess={() => setIsConsultationOpen(false)}
            />
          </Suspense>
        </DialogContent>
      )}
    </Dialog>
  );
});

export default CompanyAboutSection;
