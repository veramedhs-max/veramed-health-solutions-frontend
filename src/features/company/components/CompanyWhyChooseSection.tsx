import { memo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Headphones,
  ReceiptText,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";

import {
  PATIENT_JOURNEY_STEPS,
  VERAMED_COMPARISON,
  WHY_CHOOSE_ADVANTAGES,
} from "../company.data";
import type { CompanyAdvantage, CompanySectionId } from "../company.types";

interface CompanyWhyChooseSectionProps {
  onNavigateSection: (sectionId: CompanySectionId) => void;
}

const ADVANTAGE_META: Record<
  CompanyAdvantage["id"],
  {
    Icon: typeof CheckCircle2;
    iconBg: string;
    badgeBg: string;
  }
> = {
  coordination: {
    Icon: CheckCircle2,
    iconBg: "bg-gradient-to-br from-[#128C7E] to-[#0B665B] text-white",
    badgeBg: "bg-[#EDF7F6] text-[#0E6B60] border-[#128C7E]/20",
  },
  hospitals: {
    Icon: ShieldCheck,
    iconBg: "bg-gradient-to-br from-[#C81018] to-[#9E0B12] text-white",
    badgeBg: "bg-rose-50 text-[#B50D14] border-rose-200/80",
  },
  transparent: {
    Icon: ReceiptText,
    iconBg: "bg-gradient-to-br from-[#B50D15] to-[#8A0810] text-white",
    badgeBg: "bg-rose-50 text-[#B50D14] border-rose-200/80",
  },
  multilingual: {
    Icon: Headphones,
    iconBg: "bg-gradient-to-br from-amber-500 to-orange-600 text-white",
    badgeBg: "bg-amber-50 text-amber-900 border-amber-200/80",
  },
};

const CompanyWhyChooseSection = memo(function CompanyWhyChooseSection({
  onNavigateSection,
}: CompanyWhyChooseSectionProps) {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="mobile-why-choose-heading"
      className="scroll-mt-[7.5rem] border-t border-slate-200/85 bg-white px-5 py-9"
    >
      <div className="mx-auto max-w-lg space-y-7">
        {/* Section Header */}
        <div>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[2px] w-5 rounded-full bg-[#C81018]"
            />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
              The Veramed Standard
            </span>
          </div>

          <h2
            id="mobile-why-choose-heading"
            className="mt-2.5 font-serif text-[24px] font-bold leading-[1.2] tracking-tight text-slate-900"
          >
            Why Families Worldwide{" "}
            <span className="text-[#C81018]">Choose Veramed</span>
          </h2>

          <p className="mt-2 text-[13px] leading-[1.65] text-slate-600">
            Medical travel shouldn’t feel overwhelming. Here is how our
            dedicated care desk protects your time, budget, and peace of mind.
          </p>
        </div>

        {/* 4 Core Advantage Cards */}
        <div className="space-y-3">
          {WHY_CHOOSE_ADVANTAGES.map((advantage) => {
            const meta =
              ADVANTAGE_META[advantage.id] ?? ADVANTAGE_META.coordination;
            const Icon = meta.Icon;

            return (
              <article
                key={advantage.id}
                className="rounded-2xl border border-slate-200/85 bg-[#FAFBFB] p-3.5 shadow-[0_6px_18px_-12px_rgba(15,23,42,0.1)]"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-xs ${meta.iconBg}`}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span
                      className={`inline-block rounded-full border px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.1em] ${meta.badgeBg}`}
                    >
                      {advantage.badge}
                    </span>

                    <h3 className="mt-1.5 text-[14.5px] font-bold leading-snug text-slate-900">
                      {advantage.title}
                    </h3>

                    <p className="mt-1 text-[12px] leading-[1.58] text-slate-600">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Classic Editorial 4-Step Care Journey */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_28px_-16px_rgba(15,23,42,0.14)]">
          {/* Thin Crimson Editorial Top Rule */}
          <div aria-hidden="true" className="h-[3px] w-full bg-[#C81018]" />

          {/* Header */}
          <div className="flex items-end justify-between gap-3 border-b border-slate-100 px-5 pt-5 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
                How It Works
              </span>
              <h3 className="mt-1 font-serif text-[20px] font-bold leading-tight tracking-tight text-slate-900">
                Your 4-Step Care Journey
              </h3>
            </div>

            <span className="shrink-0 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#B50D14]">
              Free Guidance
            </span>
          </div>

          {/* Clean Connected Stepper (Zero Nested Boxes) */}
          <ol className="px-5 pt-5 pb-2">
            {PATIENT_JOURNEY_STEPS.map((item, idx) => {
              const isLast = idx === PATIENT_JOURNEY_STEPS.length - 1;

              return (
                <li key={item.step} className="relative flex gap-4">
                  {/* Left Rail: Crimson Step Numeral + Hairline Connector */}
                  <div className="relative flex flex-col items-center">
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C81018] font-serif text-[12px] font-bold text-white shadow-[0_4px_10px_-3px_rgba(200,16,24,0.45)]">
                      {item.step}
                    </span>

                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="my-1.5 w-px flex-1 bg-rose-200"
                      />
                    )}
                  </div>

                  {/* Right Content */}
                  <div
                    className={`min-w-0 flex-1 ${isLast ? "pb-3" : "mb-4 border-b border-slate-100 pb-4"
                      }`}
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#128C7E]">
                      {item.duration}
                    </span>

                    <h4 className="mt-0.5 text-[14.5px] font-bold leading-snug text-slate-900">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-[12.5px] leading-[1.6] text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* The Veramed Difference Comparison Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)]">
          <div className="bg-gradient-to-r from-[#C81018] via-[#B50D15] to-[#940910] px-4 py-3 text-white">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <BadgeCheck
                  size={15}
                  aria-hidden="true"
                  className="shrink-0 text-white"
                />
                <h3 className="text-[14px] font-extrabold tracking-tight">
                  The Veramed Difference
                </h3>
              </div>
              <span className="text-[10px] font-semibold text-rose-100">
                Patient-First Promise
              </span>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {VERAMED_COMPARISON.map((row) => (
              <div key={row.topic} className="p-3.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  {row.topic}
                </p>

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-slate-200/75 bg-slate-50/90 p-2.5">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                      <X
                        size={11}
                        aria-hidden="true"
                        className="shrink-0 text-[#C81018]"
                      />
                      <span>Going Alone</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-slate-600">
                      {row.withoutVeramed}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#128C7E]/25 bg-[#EDF7F6]/70 p-2.5">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-[#0E6B60]">
                      <Check
                        size={11}
                        strokeWidth={2.6}
                        aria-hidden="true"
                        className="shrink-0 text-[#128C7E]"
                      />
                      <span>With Veramed</span>
                    </div>
                    <p className="mt-1 text-[11px] font-semibold leading-snug text-slate-900">
                      {row.withVeramed}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof Bridge + Direct Contact CTA */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_10px_26px_-16px_rgba(15,23,42,0.14)]">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <div
                  aria-hidden="true"
                  className="inline-flex shrink-0 items-center gap-0.5"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={12}
                      className="fill-[#FFC107] text-[#FFC107]"
                    />
                  ))}
                </div>
                <span className="shrink-0 whitespace-nowrap text-[12.5px] font-extrabold tabular-nums text-slate-900">
                  4.9 / 5
                </span>
              </div>

              <p className="mt-1 truncate text-[11.5px] font-medium text-slate-500">
                Verified Patient Stories
              </p>
            </div>

            <Link
              to="/leave-review"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-[11px] font-bold text-[#C81018] transition-colors hover:bg-rose-100/80 active:scale-[0.98]"
            >
              <span>Read Reviews</span>
              <ArrowRight size={12} aria-hidden="true" className="shrink-0" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => onNavigateSection("contact")}
            className="mt-3.5 inline-flex min-h-[46px] w-full items-center justify-between gap-2 rounded-xl bg-[#C81018] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[0_8px_18px_-6px_rgba(200,16,24,0.5)] transition-all hover:bg-[#AE0D14] active:scale-[0.99]"
          >
            <span className="text-left leading-snug">
              Request Free Doctor Opinion &amp; Estimate
            </span>
            <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
});

export default CompanyWhyChooseSection;
