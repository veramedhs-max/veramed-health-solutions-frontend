import { memo } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Award,
    BedDouble,
    Building2,
    Calendar,
    MapPin,
    ShieldCheck,
    Star,
    Stethoscope,
} from "lucide-react";

import { HOSPITAL_DEFAULTS } from "../hospital.constants";
import type { FeaturedHospital } from "../hospital.types";

interface FeaturedHospitalCardProps {
    readonly hospital: FeaturedHospital;
    readonly isSingleCard?: boolean;
    readonly isPriority?: boolean;
}

const FeaturedHospitalCard = memo(function FeaturedHospitalCard({
    hospital,
    isSingleCard = false,
    isPriority = false,
}: FeaturedHospitalCardProps) {
    const {
        name,
        hospitalTypeLabel,
        locationLabel,
        image,
        imageAlt,
        accreditations,
        totalSpecialitiesLabel,
        bedsLabel,
        establishedLabel,
        doctorsLabel,
        ratingLabel,
        shortDescription,
        specialties,
        detailPath,
    } = hospital;

    const visibleAccreditations =
        accreditations.length > 0
            ? accreditations
            : [HOSPITAL_DEFAULTS.DEFAULT_ACCREDITATION];

    const visibleSpecialties = specialties.slice(
        0,
        HOSPITAL_DEFAULTS.MAX_VISIBLE_SPECIALTIES
    );
    const remainingSpecialtiesCount = Math.max(
        0,
        specialties.length - visibleSpecialties.length
    );

    return (
        <article
            className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200/95 bg-white shadow-[0_10px_26px_-12px_rgba(15,41,66,0.16)] ${
                isSingleCard
                    ? "w-full"
                    : "w-[304px] shrink-0 snap-start sm:w-[324px]"
            }`}
        >
            {/* Hospital Photo Header — Unobstructed, zero dark tint or GPU transform blur */}
            <Link
                to={detailPath}
                aria-label={`Explore ${name}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 focus-visible:outline-none"
            >
                <img
                    src={image}
                    alt={imageAlt}
                    loading={isPriority ? "eager" : "lazy"}
                    fetchPriority={isPriority ? "high" : "auto"}
                    onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        target.onerror = null;
                        target.src = HOSPITAL_DEFAULTS.FALLBACK_IMAGE;
                    }}
                    className="block h-full w-full object-cover object-center"
                />

                {/* Compact Solid Corner Pill (No dark wash or backdrop-blur over the photo) */}
                <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1">
                    {visibleAccreditations.map((badge) => (
                        <span
                            key={badge}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 text-[9.5px] font-extrabold tracking-wide text-[#0F2942] shadow-sm"
                        >
                            <ShieldCheck
                                aria-hidden="true"
                                className="h-3 w-3 shrink-0 text-emerald-600"
                            />
                            <span>{badge}</span>
                        </span>
                    ))}
                </div>

                {ratingLabel && (
                    <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#0F2942] px-2 py-0.5 text-[10px] font-bold tabular-nums text-white shadow-sm">
                        <Star
                            aria-hidden="true"
                            className="h-2.5 w-2.5 fill-[#FFC107] text-[#FFC107]"
                        />
                        <span>{ratingLabel}</span>
                    </span>
                )}
            </Link>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-3.5">
                <div>
                    {/* Location & Specialities Count Row */}
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex min-w-0 items-center gap-1 text-[11px] font-semibold text-slate-600">
                            <MapPin
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-[#C81018]"
                            />
                            <span className="truncate">{locationLabel}</span>
                        </span>

                        {totalSpecialitiesLabel && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#128C7E]/20 bg-[#EDF7F6] px-2 py-0.5 text-[9.5px] font-extrabold text-[#0E6B60]">
                                <Award
                                    aria-hidden="true"
                                    className="h-2.5 w-2.5 shrink-0 text-[#128C7E]"
                                />
                                <span>{totalSpecialitiesLabel}</span>
                            </span>
                        )}
                    </div>

                    <Link
                        to={detailPath}
                        className="mt-1.5 block focus-visible:outline-none"
                    >
                        <h3 className="line-clamp-1 text-[16.5px] font-extrabold leading-snug tracking-tight text-[#0F2942] transition-colors group-hover:text-[#C81018]">
                            {name}
                        </h3>
                    </Link>

                    {/* Hospital Type & Facility Capacity Meta Bar */}
                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold text-slate-500">
                        <span className="inline-flex items-center gap-1 text-[#0E6B60]">
                            <Building2
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-[#128C7E]"
                            />
                            <span>{hospitalTypeLabel}</span>
                        </span>

                        {bedsLabel && (
                            <span className="inline-flex items-center gap-1">
                                <BedDouble
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0 text-[#128C7E]"
                                />
                                <span>{bedsLabel}</span>
                            </span>
                        )}

                        {doctorsLabel && (
                            <span className="inline-flex items-center gap-1">
                                <Stethoscope
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0 text-[#C81018]"
                                />
                                <span>{doctorsLabel}</span>
                            </span>
                        )}

                        {establishedLabel && (
                            <span className="inline-flex items-center gap-1">
                                <Calendar
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                />
                                <span>{establishedLabel}</span>
                            </span>
                        )}
                    </div>

                    {/* Short Description */}
                    <p className="mt-2 line-clamp-2 text-[12px] leading-[1.55] text-slate-600">
                        {shortDescription}
                    </p>

                    {/* Key Specialty Tags */}
                    {visibleSpecialties.length > 0 && (
                        <ul
                            aria-label={`Key specialties at ${name}`}
                            className="mt-2.5 flex flex-wrap items-center gap-1.5"
                        >
                            {visibleSpecialties.map((spec) => (
                                <li
                                    key={spec}
                                    className="max-w-[130px] truncate rounded-md border border-[#128C7E]/15 bg-[#EDF7F6] px-2 py-0.5 text-[10px] font-bold text-[#0E6B60]"
                                >
                                    {spec}
                                </li>
                            ))}
                            {remainingSpecialtiesCount > 0 && (
                                <li className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                                    +{remainingSpecialtiesCount} more
                                </li>
                            )}
                        </ul>
                    )}
                </div>

                {/* Primary Card Action: Explore Hospital */}
                <div className="mt-3.5 border-t border-slate-100 pt-3">
                    <Link
                        to={detailPath}
                        className="inline-flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl bg-[#C81018] px-3.5 py-2 text-[12px] font-bold tracking-wide text-white shadow-[0_6px_16px_-6px_rgba(200,16,24,0.48)] transition-colors hover:bg-[#AE0D14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81018] focus-visible:ring-offset-1"
                    >
                        <span className="inline-flex items-center gap-1.5">
                            <Building2
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-rose-100"
                            />
                            <span>Explore Hospital</span>
                        </span>
                        <ArrowRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                    </Link>
                </div>
            </div>
        </article>
    );
});

export default FeaturedHospitalCard;
