import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import type { TreatmentItem } from "@/store/treatmentStore";
import fallbackTreatmentImg from "@/assets/serviceSection.jpeg";

interface SubTreatmentCardProps {
    subTreatment: TreatmentItem;
    parentSlug: string;
    parentTitle?: string;
    fallbackImage?: string;
    customTo?: string;
    index?: number;
}

const SubTreatmentCard = ({
    subTreatment,
    parentSlug,
    parentTitle,
    fallbackImage,
    customTo,
}: SubTreatmentCardProps) => {
    const { slug, title, image, category, costRange, shortDescription } =
        subTreatment;

    const imgSrc = image?.trim()
        ? image
        : fallbackImage?.trim()
          ? fallbackImage
          : fallbackTreatmentImg;
    const altText = parentTitle
        ? `${title} — ${parentTitle} procedure`
        : title;
    const destination = customTo ?? `/treatments/${parentSlug}/${slug}`;

    return (
        <Link
            to={destination}
            className="group flex w-full flex-col rounded-2xl bg-white border border-slate-200/95 shadow-[0_8px_22px_-10px_rgba(15,41,66,0.14)] overflow-hidden active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16324F]"
        >
            {/* Treatment Photo */}
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                    src={imgSrc}
                    alt={altText}
                    loading="lazy"
                    onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        target.onerror = null;
                        target.src = fallbackTreatmentImg;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#081524]/60 to-transparent"
                />

                {category && (
                    <span className="absolute top-2 left-2 max-w-[82%] truncate px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-sm text-[9px] font-bold text-[#0F2942] shadow-sm">
                        {category}
                    </span>
                )}
            </div>

            {/* Card Body */}
            <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                    <h3 className="text-[16px] font-bold leading-snug text-[#0F2942] line-clamp-2 group-hover:text-blue-700 transition-colors">
                        {title}
                    </h3>
                    {shortDescription && (
                        <p className="mt-1 text-[12px] text-slate-600 leading-snug line-clamp-2">
                            {shortDescription}
                        </p>
                    )}
                </div>

                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
                    <span className="text-[10.5px] font-bold text-[#16324F] truncate">
                        {costRange ? costRange : "View Details"}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#E00F15] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
            </div>
        </Link>
    );
};

export default SubTreatmentCard;
