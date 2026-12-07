import { memo } from "react";
import { Building2, PhoneCall, Sparkles } from "lucide-react";

import { COMPANY_SECTION_NAV } from "../company.data";
import type { CompanySectionId } from "../company.types";

interface CompanySectionNavProps {
  activeSection: CompanySectionId;
  onSelectSection: (sectionId: CompanySectionId) => void;
}

const SECTION_ICONS: Record<CompanySectionId, typeof Building2> = {
  about: Building2,
  "why-choose-us": Sparkles,
  contact: PhoneCall,
};

const CompanySectionNav = memo(function CompanySectionNav({
  activeSection,
  onSelectSection,
}: CompanySectionNavProps) {
  return (
    <nav
      aria-label="Company sections"
      className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-30 border-b border-slate-200/85 bg-white/95 px-3 py-2 backdrop-blur-md shadow-[0_6px_18px_-12px_rgba(15,41,66,0.18)]"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-1.5 rounded-xl bg-[#F2F6F8] p-1 border border-slate-200/70">
        {COMPANY_SECTION_NAV.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = SECTION_ICONS[item.id];

          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? "location" : undefined}
              aria-controls={item.id}
              onClick={() => onSelectSection(item.id)}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-bold tracking-tight transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#128C7E] ${isActive
                  ? "bg-[#0F2942] text-white shadow-[0_4px_12px_-4px_rgba(15,41,66,0.45)]"
                  : "text-slate-600 hover:bg-white/80 hover:text-[#0F2942]"
                }`}
            >
              <Icon
                size={13}
                aria-hidden="true"
                className={
                  isActive
                    ? "text-cyan-300 shrink-0"
                    : "text-[#128C7E] shrink-0"
                }
              />

              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
});

export default CompanySectionNav;