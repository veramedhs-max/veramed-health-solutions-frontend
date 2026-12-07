import { memo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Compass,
  Globe,
  HeartHandshake,
  MapPin,
  Quote,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

import heroVisual from "@/assets/serviceSection.jpeg";
import {
  ABOUT_TRUST_METRICS,
  CORE_VALUES,
  PARTNER_HOSPITALS,
} from "../company.data";
import type { CompanySectionId } from "../company.types";

interface CompanyAboutSectionProps {
  onNavigateSection: (sectionId: CompanySectionId) => void;
}

const VALUE_ICONS = {
  integrity: ShieldCheck,
  transparency: Compass,
  compassion: HeartHandshake,
} as const;

const CompanyAboutSection = memo(function CompanyAboutSection({
  onNavigateSection,
}: CompanyAboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="mobile-about-heading"
      className="scroll-mt-[7.5rem] bg-[#F4F7F8]"
    >
      {/* Editorial Hero Canvas with Signature Veramed Wave */}
      <div className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#EEF6F6] px-4 pt-5 pb-12">
        {/* Ambient Brand Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-[#128C7E]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 -left-16 h-40 w-40 rounded-full bg-[#C81018]/8 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-lg">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#128C7E]/25 bg-[#EDF7F6] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0E6B60]">
            <ShieldCheck
              size={13}
              aria-hidden="true"
              className="shrink-0 text-[#C81018]"
            />
            <span>ISO Certified Partner • Since 2016</span>
          </div>

          {/* Editorial Headline */}
          <h1
            id="mobile-about-heading"
            className="mt-3 font-serif text-[clamp(25px,7vw,31px)] font-bold leading-[1.16] tracking-tight text-[#0F2942]"
          >
            Compassionate Global Healthcare,{" "}
            <span className="relative inline-block text-[#C81018]">
              Guided With Care
              <svg
                aria-hidden="true"
                viewBox="0 0 160 10"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2 w-full text-[#C81018]"
              >
                <path
                  d="M2 7 Q 80 1 158 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-3 text-[13px] font-medium leading-[1.6] text-slate-600">
            Veramed Health Solutions connects international patients with
            India’s finest JCI &amp; NABH accredited hospitals — combining
            medical expertise, transparent pricing, and warm personal support.
          </p>

          {/* Editorial Visual Card */}
          <div className="relative mt-4 overflow-hidden rounded-2xl bg-slate-100 shadow-[0_14px_32px_-12px_rgba(15,41,66,0.28)] ring-1 ring-slate-200/90">
            <img
              src={heroVisual}
              alt="Veramed Health Solutions international medical coordination team assisting patients in India"
              className="aspect-[16/9] w-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081524]/80 via-[#081524]/20 to-transparent"
            />

            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#0F2942]/80 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                  <MapPin
                    size={11}
                    aria-hidden="true"
                    className="text-emerald-400 shrink-0"
                  />
                  <span>Gurugram, Delhi NCR • India</span>
                </span>
                <p className="mt-1.5 text-[12.5px] font-bold leading-snug text-white">
                  Trusted International Patient Concierge
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-[#0F2942] shadow-sm">
                <Calendar
                  size={12}
                  aria-hidden="true"
                  className="text-[#C81018]"
                />
                <span>Est. 2016</span>
              </span>
            </div>
          </div>

          {/* 3-Metric Trust Strip */}
          <div className="mt-4 grid grid-cols-3 divide-x divide-slate-200/90 rounded-2xl border border-slate-200/90 bg-white px-2 py-3 shadow-[0_8px_22px_-10px_rgba(15,41,66,0.12)]">
            {ABOUT_TRUST_METRICS.map((metric) => {
              const Icon =
                metric.accent === "teal"
                  ? Star
                  : metric.accent === "crimson"
                    ? Globe
                    : Award;

              const iconColor =
                metric.accent === "teal"
                  ? "fill-[#FFC107] text-[#FFC107]"
                  : metric.accent === "crimson"
                    ? "text-[#C81018]"
                    : "text-[#128C7E]";

              return (
                <div
                  key={metric.label}
                  className="flex flex-col items-center justify-center px-1.5 text-center"
                >
                  <div className="flex items-center gap-1">
                    <Icon
                      size={14}
                      aria-hidden="true"
                      className={`shrink-0 ${iconColor}`}
                    />
                    <span className="text-[15px] font-extrabold leading-none tracking-tight text-[#0F2942]">
                      {metric.value}
                    </span>
                  </div>
                  <span className="mt-1 text-[10px] font-semibold leading-tight text-slate-500">
                    {metric.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Signature Veramed Wave Divider */}
        <svg
          viewBox="0 0 400 65"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-[32px] w-full"
        >
          <path
            d="M150 48 C230 15 306 90 400 0 L400 65 L150 65 Z"
            fill="#E50914"
          />
          <path
            d="M0 57 C100 10 190 75 280 55 C340 55 380 44 400 30 L400 65 L0 65 Z"
            fill="#F4F7F8"
          />
          <path
            d="M0 58 C65 12 140 55 215 65"
            fill="none"
            stroke="#008F91"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* Story, Founder, Mission & Hospital Network Body */}
      <div className="mx-auto max-w-lg space-y-4 px-4 pt-3 pb-7">
        {/* Our Story Card */}
        <article className="relative overflow-hidden rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_6px_22px_-8px_rgba(15,41,66,0.08)]">
          <div
            aria-hidden="true"
            className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#128C7E] to-[#0F2942]"
          />

          <div className="pl-2">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#128C7E]">
              Our Story
            </span>
            <h2 className="mt-1 text-[18px] font-extrabold leading-snug tracking-tight text-[#0F2942]">
              Bridging Families to World-Class Treatment in India
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.65] text-slate-600">
              Founded in{" "}
              <strong className="font-bold text-[#0F2942]">2016</strong> by{" "}
              <strong className="font-bold text-[#0F2942]">
                Mr. Shah Fahad
              </strong>
              , Veramed Health Solutions began in Delhi NCR with a clear
              purpose: make international medical travel safe, transparent, and
              deeply human.
            </p>
            <p className="mt-2 text-[12.5px] leading-[1.65] text-slate-600">
              With over{" "}
              <strong className="font-bold text-[#0F2942]">
                13+ years of healthcare industry experience
              </strong>
              , we guide families from Africa, CIS, the Middle East, Europe, and
              South Asia through every clinical and travel milestone.
            </p>
          </div>
        </article>

        {/* Founder Leadership Spotlight Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2942] via-[#133554] to-[#0B1E32] p-4 text-white shadow-[0_14px_30px_-10px_rgba(15,41,66,0.42)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#128C7E]/25 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-[#C81018]/20 blur-2xl"
          />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#128C7E] to-[#0B5C53] text-[15px] font-extrabold tracking-wide text-white shadow-inner"
              >
                SF
              </div>
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-white/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-cyan-300">
                  Founder &amp; Leadership
                </span>
                <h3 className="mt-0.5 text-[16px] font-extrabold leading-tight text-white">
                  Mr. Shah Fahad
                </h3>
                <p className="text-[11px] font-medium text-slate-300">
                  Founder, Veramed Health Solutions • 13+ Yrs Exp
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.06] p-3">
              <Quote
                size={14}
                aria-hidden="true"
                className="mb-1 text-cyan-300/70"
              />
              <p className="text-[12px] italic leading-[1.6] text-slate-100">
                “When a family travels thousands of miles for medical care, they
                deserve more than appointments — they deserve honesty, clinical
                clarity, and a partner who stands beside them like family.”
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <Link
                to="/meet-out-team"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-[11.5px] font-bold text-[#0F2942] shadow-xs transition-transform active:scale-[0.98]"
              >
                <Users size={13} aria-hidden="true" className="text-[#128C7E]" />
                <span>Meet Our Team</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => onNavigateSection("contact")}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-[11.5px] font-semibold text-white transition-colors hover:bg-white/15 active:scale-[0.98]"
              >
                <span>Talk to Desk</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mission & Core Values */}
        <div className="rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_6px_22px_-8px_rgba(15,41,66,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#C81018]">
                Mission &amp; Values
              </span>
              <h3 className="mt-0.5 text-[16px] font-extrabold text-[#0F2942]">
                Built Around Patient Trust
              </h3>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF7F6] text-[#128C7E]">
              <HeartHandshake size={18} aria-hidden="true" />
            </div>
          </div>

          <p className="mt-2 rounded-xl bg-[#F8FAFA] p-3 text-[12px] leading-[1.6] text-slate-600 border border-slate-100">
            To empower international patients with safe, ethical, and affordable
            access to world-class Indian healthcare — backed by verified medical
            guidance and end-to-end personal care.
          </p>

          <div className="mt-3 space-y-2.5">
            {CORE_VALUES.map((item) => {
              const Icon =
                VALUE_ICONS[item.id as keyof typeof VALUE_ICONS] ?? ShieldCheck;
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#128C7E] shadow-2xs ring-1 ring-slate-200/70">
                    <Icon size={15} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[12.5px] font-bold text-[#0F2942]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-[11.5px] leading-[1.5] text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Premier Hospital Network Strip */}
        <div className="rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_6px_22px_-8px_rgba(15,41,66,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Building2
                size={15}
                aria-hidden="true"
                className="text-[#C81018] shrink-0"
              />
              <h3 className="text-[13.5px] font-extrabold text-[#0F2942]">
                Accredited Hospital Network
              </h3>
            </div>
            <Link
              to="/treatments"
              className="text-[11px] font-bold text-[#128C7E] hover:underline"
            >
              Treatments →
            </Link>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {PARTNER_HOSPITALS.map((hospital) => (
              <div
                key={hospital.name}
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-2.5"
              >
                <span className="inline-block rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800 border border-emerald-200/70">
                  {hospital.accreditation}
                </span>
                <p className="mt-1.5 text-[11.5px] font-bold leading-snug text-[#0F2942]">
                  {hospital.name}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                  {hospital.city}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default CompanyAboutSection;
