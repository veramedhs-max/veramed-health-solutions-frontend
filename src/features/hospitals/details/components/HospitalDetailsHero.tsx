import { memo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    ArrowLeft,
    CalendarCheck,
    ChevronRight,
    Clock,
    Hospital,
    MapPin,
    MessageCircle,
    ShieldCheck,
    Stethoscope,
    UserRoundCheck,
} from "lucide-react";

import {
    HOSPITAL_DETAILS_HERO,
    HOSPITAL_DETAILS_NAVIGATION,
} from "../hospitalDetails.constants";

import {
    formatHospitalDetailsLocation,
    getAvailableHospitalValue,
    getHospitalDetailsImageUrl,
} from "../hospitalDetails.utils";

import type { HospitalDetailsData } from "../hospitalDetails.types";

interface HospitalDetailsHeroProps {
    hospital: HospitalDetailsData;
    totalDoctors?: number;
    onConsult?: () => void;
    onWhatsApp?: () => void;
}

const HospitalDetailsHero = memo(function HospitalDetailsHero({
    hospital,
    totalDoctors = 0,
    onConsult,
    onWhatsApp,
}: HospitalDetailsHeroProps) {
    const navigate = useNavigate();

    const {
        name,
        image,
        location,
        hospitalType,
        totalSpecialities,
    } = hospital;

    const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

    const imageUrl = getHospitalDetailsImageUrl(image?.url);
    const locationLabel = formatHospitalDetailsLocation(location);
    const availableHospitalType = getAvailableHospitalValue(hospitalType);
    const hasSpecialities = totalSpecialities > 0;
    const hasDoctors = totalDoctors > 0;

    const handleBack = () => {
        const historyIdx = (
            window.history.state as { idx?: number } | null
        )?.idx;

        if (typeof historyIdx === "number" && historyIdx > 0) {
            navigate(-1);
        } else {
            navigate(HOSPITAL_DETAILS_NAVIGATION.HOSPITALS_PATH);
        }
    };

    const hasActions = Boolean(onConsult || onWhatsApp);

    return (
        <section
            aria-labelledby="hospital-details-heading"
            className="relative overflow-hidden border-b border-slate-200/80 bg-white"
        >
            {/* Subtle Architectural Background Tint */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -top-28 -right-24 h-72 w-72 rounded-full bg-rose-100/45 blur-3xl" />
                <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#EDF7F6]/90 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-[1280px] px-4 pt-3.5 pb-6 sm:px-6 sm:pt-5 sm:pb-8 lg:px-8 lg:pt-6 lg:pb-10">
                {/* Top Navigation & Trust Bar */}
                <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <button
                            type="button"
                            onClick={handleBack}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200/90 bg-[#F6F8FA] px-3 py-1.5 text-xs font-bold text-[#0F2942] transition-colors hover:bg-slate-200/70 active:scale-[0.98]"
                        >
                            <ArrowLeft
                                size={14}
                                className="text-[#C81018]"
                                aria-hidden="true"
                            />
                            <span>Back</span>
                        </button>

                        {/* Breadcrumb */}
                        <nav
                            aria-label="Breadcrumb"
                            className="hidden min-w-0 items-center gap-1.5 text-[12.5px] sm:flex"
                        >
                            <Link
                                to={HOSPITAL_DETAILS_NAVIGATION.HOME_PATH}
                                className="shrink-0 text-slate-500 transition-colors hover:text-[#C81018]"
                            >
                                {HOSPITAL_DETAILS_NAVIGATION.HOME_LABEL}
                            </Link>

                            <ChevronRight
                                size={13}
                                className="shrink-0 text-slate-300"
                                aria-hidden="true"
                            />

                            <Link
                                to={HOSPITAL_DETAILS_NAVIGATION.HOSPITALS_PATH}
                                className="shrink-0 text-slate-500 transition-colors hover:text-[#C81018]"
                            >
                                {HOSPITAL_DETAILS_NAVIGATION.HOSPITALS_LABEL}
                            </Link>

                            <ChevronRight
                                size={13}
                                className="shrink-0 text-slate-300"
                                aria-hidden="true"
                            />

                            <span
                                aria-current="page"
                                className="truncate font-semibold text-[#C81018]"
                            >
                                {name}
                            </span>
                        </nav>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-800 sm:px-3 sm:text-[11px]">
                        <ShieldCheck
                            size={13}
                            className="shrink-0 text-emerald-600"
                            aria-hidden="true"
                        />
                        <span>Verified Partner</span>
                    </span>
                </div>

                {/* Editorial Asymmetric Hero Grid */}
                <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10">
                    {/* Hospital Image (First on mobile for instant recognition, right on desktop) */}
                    <div className="lg:order-2 lg:col-span-5">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-[0_18px_38px_-18px_rgba(15,41,66,0.22)]">
                            {imageUrl && imageUrl !== failedImageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt={name}
                                    loading="eager"
                                    fetchPriority="high"
                                    onError={() => setFailedImageUrl(imageUrl)}
                                    className="block h-full w-full object-cover object-center"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-slate-100">
                                    <Hospital
                                        size={48}
                                        strokeWidth={1.5}
                                        className="text-slate-300"
                                        aria-hidden="true"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Hospital Identity, Key Metrics & Patient CTAs */}
                    <div className="min-w-0 lg:order-1 lg:col-span-7">
                        {/* Eyebrow: Hospital Type */}
                        {availableHospitalType && (
                            <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#128C7E]/20 bg-[#EDF7F6] px-3 py-1 text-[11px] font-bold tracking-wide text-[#0E6B60] sm:text-xs">
                                <Hospital
                                    size={13}
                                    className="shrink-0 text-[#128C7E]"
                                    aria-hidden="true"
                                />
                                <span>{availableHospitalType}</span>
                            </div>
                        )}

                        {/* Hospital Name */}
                        <h1
                            id="hospital-details-heading"
                            className="font-display text-[22px] font-bold leading-[1.2] tracking-[-0.015em] text-[#0F2942] sm:text-[30px] lg:text-[38px]"
                        >
                            {name}
                        </h1>

                        {/* Location & Support Meta Line */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-medium text-[#526778] sm:text-[14px]">
                            {locationLabel && (
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin
                                        size={15}
                                        className="shrink-0 text-[#C81018]"
                                        aria-hidden="true"
                                    />
                                    <span>{locationLabel}</span>
                                </span>
                            )}

                            {locationLabel && (
                                <span
                                    aria-hidden="true"
                                    className="hidden h-1 w-1 rounded-full bg-slate-300 sm:inline-block"
                                />
                            )}

                            <span className="inline-flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                <span>International Patient Desk</span>
                            </span>
                        </div>

                        {/* Unified Key Stats Grid */}
                        <div
                            className={`mt-5 grid gap-2.5 sm:gap-3 ${
                                hasSpecialities && hasDoctors
                                    ? "grid-cols-3"
                                    : hasSpecialities || hasDoctors
                                      ? "grid-cols-2"
                                      : "grid-cols-1 sm:grid-cols-2"
                            }`}
                        >
                            {hasSpecialities && (
                                <div className="flex flex-col justify-center rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:px-3.5 sm:py-3">
                                    <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0F1] sm:flex">
                                        <Stethoscope
                                            size={17}
                                            className="text-[#C81018]"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-[19px] font-extrabold leading-none tracking-tight tabular-nums text-[#0F2942] sm:text-[22px]">
                                            {totalSpecialities}+
                                        </p>
                                        <p className="mt-1 truncate text-[10.5px] font-semibold text-slate-500 sm:text-[11.5px]">
                                            {HOSPITAL_DETAILS_HERO.SPECIALITIES_LABEL}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {hasDoctors && (
                                <div className="flex flex-col justify-center rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:px-3.5 sm:py-3">
                                    <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF7F6] sm:flex">
                                        <UserRoundCheck
                                            size={17}
                                            className="text-[#128C7E]"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-[19px] font-extrabold leading-none tracking-tight tabular-nums text-[#0F2942] sm:text-[22px]">
                                            {totalDoctors}+
                                        </p>
                                        <p className="mt-1 truncate text-[10.5px] font-semibold text-slate-500 sm:text-[11.5px]">
                                            Specialists
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col justify-center rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:px-3.5 sm:py-3">
                                <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF2F6] sm:flex">
                                    <Clock
                                        size={17}
                                        className="text-[#0F2942]"
                                        aria-hidden="true"
                                    />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-[19px] font-extrabold leading-none tracking-tight tabular-nums text-[#0F2942] sm:text-[22px]">
                                        24/7
                                    </p>
                                    <p className="mt-1 truncate text-[10.5px] font-semibold text-slate-500 sm:text-[11.5px]">
                                        Care Support
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action CTAs */}
                        {hasActions && (
                            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                                {onConsult && (
                                    <button
                                        type="button"
                                        onClick={onConsult}
                                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#C81018] px-3.5 py-2.5 text-[12px] font-bold text-white shadow-[0_10px_20px_-8px_rgba(200,16,24,0.48)] transition-colors hover:bg-[#AE0D14] active:scale-[0.98] sm:px-5 sm:text-[13.5px]"
                                    >
                                        <CalendarCheck
                                            size={15}
                                            className="shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span className="whitespace-nowrap">
                                            Get Free Opinion
                                        </span>
                                    </button>
                                )}

                                {onWhatsApp && (
                                    <button
                                        type="button"
                                        onClick={onWhatsApp}
                                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300/90 bg-white px-3.5 py-2.5 text-[12px] font-bold text-[#0F2942] shadow-2xs transition-colors hover:border-[#128C7E]/50 hover:bg-[#EDF7F6]/60 active:scale-[0.98] sm:px-5 sm:text-[13.5px]"
                                    >
                                        <MessageCircle
                                            size={15}
                                            className="shrink-0 text-[#128C7E]"
                                            aria-hidden="true"
                                        />
                                        <span className="whitespace-nowrap">
                                            WhatsApp Team
                                        </span>
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
});

export default HospitalDetailsHero;
