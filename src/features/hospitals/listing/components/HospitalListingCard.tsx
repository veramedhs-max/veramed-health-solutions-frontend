import { useState } from "react";
import { Link } from "react-router-dom";

import {
    MapPin,
    Stethoscope,
    ArrowRight,
    Hospital,
} from "lucide-react";

import {
    HOSPITAL_LISTING_UI,
} from "../hospitalListing.constants";

import {
    getHospitalDetailsPath,
} from "../hospitalListing.utils";

import type {
    HospitalListingCardData,
} from "../hospitalListing.types";

// ==========================================
// Component Props
// ==========================================

interface HospitalListingCardProps {
    hospital: HospitalListingCardData;
}

// ==========================================
// Component
// ==========================================

const HospitalListingCard = ({
    hospital,
}: HospitalListingCardProps) => {
    const {
        name,
        slug,
        image,
        location,
        hospitalType,
        totalSpecialities,
    } = hospital;

    const [failedImageUrl, setFailedImageUrl] =
        useState<string | null>(null);

    const imageUrl = image?.url?.trim();

    const hospitalPath = getHospitalDetailsPath(slug);

    const locationLabel = [
        location.city,
        location.country,
    ]
        .filter(Boolean)
        .join(", ");

    return (
        <article className="h-full">

            <Link
                to={hospitalPath}
                aria-label={`View ${name}`}
                className="group flex h-full flex-col rounded-[14px] border border-slate-200/90 bg-white p-2.5 shadow-[0_3px_12px_rgba(15,41,66,0.04)] transition-all duration-200 hover:border-[#C81018]/25 hover:shadow-[0_8px_24px_rgba(15,41,66,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81018] md:p-3"
            >

                {/* Hospital Image and Information */}
                <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2.5 min-[380px]:grid-cols-[110px_minmax(0,1fr)] md:grid-cols-1 md:gap-4">

                    {/* Hospital Image */}
                    <div className="relative min-h-[110px] overflow-hidden rounded-[9px] bg-slate-100 md:aspect-[16/10] md:rounded-xl">

                        {imageUrl &&
                            imageUrl !== failedImageUrl ? (
                            <img
                                src={imageUrl}
                                alt={name}
                                loading="lazy"
                                decoding="async"
                                onError={() =>
                                    setFailedImageUrl(imageUrl)
                                }
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                                <Hospital
                                    size={36}
                                    className="text-slate-300"
                                    aria-hidden="true"
                                />
                            </div>
                        )}

                    </div>

                    {/* Hospital Information */}
                    <div className="flex min-w-0 flex-col items-start justify-center gap-1.5 py-0.5 md:gap-2 md:px-1">

                        {/* Location */}
                        <div className="flex items-start gap-1">

                            <MapPin
                                size={13}
                                className="mt-0.5 shrink-0 text-[#C81018] md:h-4 md:w-4"
                                aria-hidden="true"
                            />

                            <span className="text-[11px] font-medium leading-snug text-[#526778] md:text-[12px]">
                                {locationLabel}
                            </span>

                        </div>

                        {/* Hospital Name */}
                        <h3 className="text-[15px] font-bold leading-snug tracking-tight text-[#0F2942] transition-colors group-hover:text-[#C81018] min-[380px]:text-[16px] md:text-[19px]">
                            {name}
                        </h3>

                        {/* Hospital Type */}
                        <p className="text-[11.5px] leading-snug text-slate-500 md:text-[13px]">
                            {hospitalType}
                        </p>

                        {/* Total Specialities */}
                        {totalSpecialities > 0 && (
                            <div className="mt-0.5 flex items-center gap-1.5">

                                <Stethoscope
                                    size={14}
                                    className="shrink-0 text-[#526778] md:h-4 md:w-4"
                                    aria-hidden="true"
                                />

                                <span className="text-[12px] font-semibold text-[#0F2942] md:text-[13px]">
                                    {totalSpecialities} Specialities
                                </span>

                            </div>
                        )}

                    </div>

                </div>

                {/* View Hospital CTA */}
                <div className="mt-auto pt-2.5 md:pt-4">

                    <span className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-red-100 bg-[#FFF5F5] px-3 py-2.5 text-[12.5px] font-bold text-[#C81018] transition-colors duration-200 group-hover:border-[#C81018] group-hover:bg-[#C81018] group-hover:text-white md:text-sm">

                        {HOSPITAL_LISTING_UI.VIEW_HOSPITAL}

                        <ArrowRight
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                        />

                    </span>

                </div>

            </Link>

        </article>
    );
};

export default HospitalListingCard;