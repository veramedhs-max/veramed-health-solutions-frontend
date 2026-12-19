import { memo, useId, useState } from "react";
import {
    BriefcaseBusiness,
    ChevronDown,
    GraduationCap,
    MessageCircle,
} from "lucide-react";

import { HOSPITAL_DETAILS_DOCTORS } from "../hospitalDetails.constants";
import {
    getAvailableHospitalValue,
    getHospitalDoctorImageUrl,
} from "../hospitalDetails.utils";
import type { HospitalDetailsDoctorCardData } from "../hospitalDetails.types";

interface HospitalDetailsDoctorCardProps {
    doctor: HospitalDetailsDoctorCardData;
}

function getDoctorInitials(fullName: string): string {
    const cleaned = fullName
        .replace(/^(?:dr\.?|prof\.?)\s+/i, "")
        .trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "MD";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const HospitalDetailsDoctorCard = memo(function HospitalDetailsDoctorCard({
    doctor,
}: HospitalDetailsDoctorCardProps) {
    const expertiseId = useId();
    const [isExpertiseExpanded, setIsExpertiseExpanded] = useState(false);
    const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

    const imageUrl = getHospitalDoctorImageUrl(doctor.image);
    const hasValidImage = Boolean(imageUrl && imageUrl !== failedImageUrl);
    const qualification = getAvailableHospitalValue(doctor.qualification);
    const experience = getAvailableHospitalValue(doctor.experience);
    const initials = getDoctorInitials(doctor.name);

    const specialtyLabels = doctor.specialties
        .map((specialty) => specialty.shortLabel || specialty.label)
        .filter(Boolean);

    const primarySpecialty = specialtyLabels[0] ?? null;

    const designation =
        getAvailableHospitalValue(doctor.designation) ||
        specialtyLabels.join(", ");

    const expertise = doctor.expertise ?? [];
    const hasExpertise = expertise.length > 0 || specialtyLabels.length > 1;

    const cleanWhatsApp = (doctor.whatsappNumber ?? "").replace(/\D/g, "");
    const whatsappHref = cleanWhatsApp
        ? `https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(
              `Hello Veramed Health Solutions, I would like to request a consultation with ${doctor.name}${doctor.hospital ? ` at ${doctor.hospital}` : ""}.`,
          )}`
        : null;

    return (
        <article className="flex h-full min-w-0 flex-col rounded-2xl border border-slate-200/85 bg-[#FBFCFE] p-3.5 transition-all duration-200 hover:border-slate-300/90 hover:bg-white hover:shadow-[0_10px_24px_-16px_rgba(15,41,66,0.18)] sm:p-4">
            {/* Doctor Identity Row */}
            <div className="flex items-start gap-3 sm:gap-3.5">
                {/* Real Photograph OR Refined Monogram Avatar */}
                {hasValidImage && imageUrl ? (
                    <div className="relative h-[88px] w-[72px] shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 sm:h-[104px] sm:w-[86px]">
                        <img
                            src={imageUrl}
                            alt={doctor.name}
                            loading="lazy"
                            onError={() => setFailedImageUrl(imageUrl)}
                            className="block h-full w-full object-cover object-top"
                        />
                    </div>
                ) : (
                    <div
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#128C7E]/20 bg-gradient-to-br from-[#0F2942] to-[#1B4A6E] font-display text-[15px] font-bold tracking-wide text-white shadow-xs sm:h-14 sm:w-14 sm:text-[17px]"
                    >
                        {initials}
                    </div>
                )}

                {/* Name, Specialty, Designation, Meta */}
                <div className="min-w-0 flex-1">
                    {primarySpecialty && (
                        <span className="mb-1 inline-flex max-w-full items-center truncate rounded-full border border-[#128C7E]/20 bg-[#EDF7F6] px-2 py-0.5 text-[10px] font-bold text-[#0E6B60]">
                            {primarySpecialty}
                        </span>
                    )}

                    <h3 className="font-display break-words text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-[#0F2942] sm:text-[16.5px]">
                        {doctor.name}
                    </h3>

                    {designation &&
                        designation.toLowerCase() !==
                            (primarySpecialty ?? "").toLowerCase() && (
                            <p className="mt-0.5 break-words text-[12px] font-semibold leading-snug text-[#C81018] sm:text-[12.5px]">
                                {designation}
                            </p>
                        )}

                    {qualification && (
                        <p className="mt-1.5 flex items-start gap-1.5 break-words text-[11.5px] leading-relaxed text-slate-600 sm:text-[12px]">
                            <GraduationCap
                                size={13.5}
                                className="mt-0.5 shrink-0 text-slate-400"
                                aria-hidden="true"
                            />
                            <span>{qualification}</span>
                        </p>
                    )}

                    {experience && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-slate-100/90 px-2 py-0.5 text-[11px] font-semibold text-[#0F2942]">
                            <BriefcaseBusiness
                                size={12.5}
                                className="shrink-0 text-[#128C7E]"
                                aria-hidden="true"
                            />
                            <span>
                                {/\bexperience\b/i.test(experience)
                                    ? experience
                                    : `${experience} Experience`}
                            </span>
                        </p>
                    )}
                </div>
            </div>

            {/* Footer Action Strip: Expertise Toggle + Direct WhatsApp Inquiry */}
            {(hasExpertise || whatsappHref) && (
                <div className="mt-auto pt-3">
                    <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
                        {hasExpertise ? (
                            <button
                                type="button"
                                onClick={() =>
                                    setIsExpertiseExpanded((prev) => !prev)
                                }
                                aria-expanded={isExpertiseExpanded}
                                aria-controls={expertiseId}
                                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-bold text-[#0F2942] transition-colors hover:bg-slate-100 hover:text-[#C81018] focus-visible:outline-2 focus-visible:outline-[#C81018] sm:text-[12px]"
                            >
                                <span>
                                    {isExpertiseExpanded
                                        ? HOSPITAL_DETAILS_DOCTORS.HIDE_EXPERTISE
                                        : HOSPITAL_DETAILS_DOCTORS.VIEW_EXPERTISE}
                                </span>
                                <ChevronDown
                                    size={14}
                                    className={`shrink-0 text-[#C81018] transition-transform duration-200 ${
                                        isExpertiseExpanded ? "rotate-180" : ""
                                    }`}
                                    aria-hidden="true"
                                />
                            </button>
                        ) : (
                            <span />
                        )}

                        {whatsappHref && (
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Request consultation with ${doctor.name} on WhatsApp`}
                                className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border border-[#128C7E]/25 bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#0E6B60] transition-colors hover:border-[#128C7E]/50 hover:bg-[#EDF7F6] sm:text-[12px]"
                            >
                                <MessageCircle
                                    size={13.5}
                                    className="shrink-0 text-[#128C7E]"
                                    aria-hidden="true"
                                />
                                <span>Consult</span>
                            </a>
                        )}
                    </div>

                    {/* Expanded Expertise Chips */}
                    {hasExpertise && (
                        <div
                            id={expertiseId}
                            hidden={!isExpertiseExpanded}
                            className="mt-2.5 rounded-xl border border-slate-200/70 bg-white p-3"
                        >
                            {specialtyLabels.length > 1 && (
                                <div className="mb-2 flex flex-wrap gap-1.5">
                                    {specialtyLabels.map((label, index) => (
                                        <span
                                            key={`${label}-${index}`}
                                            className="rounded-full border border-rose-200/80 bg-[#FFF5F5] px-2.5 py-0.5 text-[10.5px] font-bold text-[#C81018]"
                                        >
                                            {label}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {expertise.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                    {expertise.map((item) => (
                                        <span
                                            key={item}
                                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/80 bg-[#F8FAFC] px-2 py-1 text-[11px] font-medium text-slate-700"
                                        >
                                            <span
                                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#128C7E]"
                                                aria-hidden="true"
                                            />
                                            <span>{item}</span>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </article>
    );
});

export default HospitalDetailsDoctorCard;
