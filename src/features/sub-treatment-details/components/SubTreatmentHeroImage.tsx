import { memo, type SyntheticEvent } from "react";

import treatmentFallbackImg from "@/assets/serviceSection.jpeg";

import type {
    SubTreatmentHeroImageProps,
} from "../SubTreatment.types";

const handleImageError = (
    event: SyntheticEvent<HTMLImageElement>
) => {
    const image = event.currentTarget;

    // Prevent an infinite fallback loop
    if (image.getAttribute("src") === treatmentFallbackImg) {
        return;
    }

    image.src = treatmentFallbackImg;
};

const SubTreatmentHeroImage = memo(
    function SubTreatmentHeroImage({
        imageSrc,
        title,
    }: SubTreatmentHeroImageProps) {

        return (
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 bg-slate-800 shadow-2xl">

                {/* Treatment image */}
                <img
                    src={imageSrc || treatmentFallbackImg}
                    alt={title}
                    onError={handleImageError}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                />

                {/* Bottom gradient overlay */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent"
                />

                {/* Image information */}
                <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-[10.5px] font-semibold text-white/90">

                    <span>
                        India Accredited Hospitals
                    </span>

                    <span className="shrink-0 rounded-full bg-[#128C7E] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        Direct Hospital Billing
                    </span>

                </div>

            </div>
        );
    }
);

export default SubTreatmentHeroImage;