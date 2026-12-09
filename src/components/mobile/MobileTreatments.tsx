import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    ChevronRight,
    Stethoscope,
} from "lucide-react";
import {
    isParentTreatment,
    useTreatmentStore,
    type TreatmentItem,
} from "@/store/treatmentStore";
import fallbackTreatmentImg from "@/assets/serviceSection.jpeg";

const HOME_TREATMENTS_TARGET = 8;

type HomeTreatmentCard = Pick<
    TreatmentItem,
    "_id" | "slug" | "title" | "shortDescription" | "image" | "category" | "costRange"
> & { customPath?: string };

const isExcludedHomeTreatment = (title: string) =>
    /brain\s*(&|and)\s*spine\s*neurosurgery/i.test(title);

const EXTRA_HOME_FALLBACKS: HomeTreatmentCard[] = [
    {
        _id: "fallback-lung-transplant",
        slug: "lung-transplant",
        title: "Lung Transplant",
        category: "Transplant",
        shortDescription:
            "Single and bilateral lung transplantation at India’s premier thoracic and ECMO centers.",
        costRange: "Free Quote",
        image: fallbackTreatmentImg,
        customPath: "/treatments",
    },
];

const MobileTreatments = () => {
    const {
        featuredTreatments,
        treatments,
        isLoadingFeatured,
        error,
        fetchFeaturedTreatments,
        fetchTreatments,
    } = useTreatmentStore();

    useEffect(() => {
        fetchFeaturedTreatments(true);
    }, [fetchFeaturedTreatments]);

    useEffect(() => {
        if (
            !isLoadingFeatured &&
            featuredTreatments.length > 0 &&
            treatments.length === 0
        ) {
            fetchTreatments();
        }
    }, [isLoadingFeatured, featuredTreatments.length, treatments.length, fetchTreatments]);

    const homeTreatments = useMemo<HomeTreatmentCard[]>(() => {
        const filteredFeatured = featuredTreatments.filter(
            (t) => isParentTreatment(t) && !isExcludedHomeTreatment(t.title)
        );

        const merged: HomeTreatmentCard[] = [...filteredFeatured];
        const seenIds = new Set(merged.map((t) => t._id));

        const eligibleAll = treatments.filter(
            (t) =>
                isParentTreatment(t) &&
                !seenIds.has(t._id) &&
                !isExcludedHomeTreatment(t.title)
        );

        // Ensure Lung Transplant from backend is always prioritized
        const lungMatch = eligibleAll.find((t) =>
            /lung/i.test(`${t.title} ${t.category}`)
        );
        if (lungMatch && !merged.some((t) => /lung/i.test(`${t.title} ${t.category}`))) {
            if (merged.length >= HOME_TREATMENTS_TARGET) {
                merged[HOME_TREATMENTS_TARGET - 1] = lungMatch;
            } else {
                merged.push(lungMatch);
            }
            seenIds.add(lungMatch._id);
        }

        for (const item of eligibleAll) {
            if (merged.length >= HOME_TREATMENTS_TARGET) break;
            if (!seenIds.has(item._id)) {
                seenIds.add(item._id);
                merged.push(item);
            }
        }

        // Fallback Lung Transplant card if it is not yet returned by the API
        if (
            merged.length > 0 &&
            !merged.some((t) => /lung/i.test(`${t.title} ${t.category}`))
        ) {
            if (merged.length >= HOME_TREATMENTS_TARGET) {
                merged[HOME_TREATMENTS_TARGET - 1] = EXTRA_HOME_FALLBACKS[0];
            } else {
                merged.push(EXTRA_HOME_FALLBACKS[0]);
            }
        }

        return merged.slice(0, HOME_TREATMENTS_TARGET);
    }, [featuredTreatments, treatments]);

    return (
        <section
            id="treatments"
            aria-label="Explore Medical Treatments in India"
            className="w-full bg-white py-7 px-3.5 border-t border-slate-200/80 text-slate-900 font-sans select-none"
        >
            <div className="flex items-end justify-between gap-2 mb-4">
                <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-slate-200 shadow-sm mb-1.5">
                        <Stethoscope className="w-3 h-3 text-[#E00F15]" />
                        <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#16324F]">
                            Centers of Excellence
                        </span>
                    </div>

                    <h2 className="text-[22px] leading-[1.2] font-bold tracking-tight text-[#FF0000]">
                        Medical <span className="text-[#128C7E]">Treatments</span> in India
                    </h2>

                    <p className="mt-1 text-[11.5px] text-slate-600 leading-snug">
                        World-class procedures across India’s top JCI &amp; NABH hospitals.
                    </p>
                </div>

                <Link
                    to="/treatments"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F8FAFC] border border-slate-200 text-[#16324F] text-[11px] font-bold shadow-sm active:scale-95 transition-all shrink-0"
                >
                    <span>View All</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-600" />
                </Link>
            </div>

            {isLoadingFeatured && featuredTreatments.length === 0 ? (
                <div className="grid grid-cols-2 gap-3">
                    {Array.from({ length: 8 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] overflow-hidden animate-pulse"
                        >
                            <div className="w-full aspect-[16/10] bg-slate-200/80" />
                            <div className="p-3 space-y-2">
                                <div className="h-3.5 w-3/4 rounded bg-slate-200" />
                                <div className="h-2.5 w-full rounded bg-slate-200/80" />
                                <div className="h-2.5 w-2/3 rounded bg-slate-200/80" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : error && featuredTreatments.length === 0 ? (
                <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4 text-center">
                    <p className="text-xs text-red-700 font-medium mb-2.5">{error}</p>
                    <button
                        type="button"
                        onClick={() => fetchFeaturedTreatments(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#16324F] text-white text-xs font-semibold active:scale-95 transition-transform"
                    >
                        <span>Retry</span>
                    </button>
                </div>
            ) : featuredTreatments.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-center text-xs text-slate-500">
                    No treatments available right now.
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-3">
                    {homeTreatments.map((item) => (
                        <Link
                            key={item._id}
                            to={item.customPath ?? `/treatments/${item.slug}`}
                            className="group flex flex-col rounded-2xl bg-white border border-slate-200/95 shadow-[0_8px_22px_-10px_rgba(15,41,66,0.14)] overflow-hidden active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16324F]"
                        >
                            {/* Treatment Photo */}
                            <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                                <img
                                    src={item.image || fallbackTreatmentImg}
                                    alt={item.title}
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

                                {item.category && (
                                    <span className="absolute top-2 left-2 max-w-[82%] truncate px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-sm text-[9px] font-bold text-[#0F2942] shadow-sm">
                                        {item.category}
                                    </span>
                                )}
                            </div>

                            {/* Card Body */}
                            <div className="p-3 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-[16px] font-bold leading-snug text-[#0F2942] line-clamp-2 group-hover:text-blue-700 transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1 text-[12px] text-slate-600 leading-snug line-clamp-2">
                                        {item.shortDescription}
                                    </p>
                                </div>

                                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
                                    <span className="text-[10.5px] font-bold text-[#16324F] truncate">
                                        {item.costRange ? item.costRange : "View Details"}
                                    </span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[#E00F15] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            <div className="mt-4">
                <Link
                    to="/treatments"
                    className="w-full py-3 px-4 rounded-xl bg-[#128C7E] hover:bg-[#1E4369] text-white text-xs font-bold tracking-wide flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-all"
                >
                    <span>Explore All Treatments</span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-300" />
                </Link>
            </div>
        </section>
    );
};

export default MobileTreatments;