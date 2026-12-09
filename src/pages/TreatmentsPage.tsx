import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    ArrowRight,
    Stethoscope,
    Loader2,
    CalendarCheck,
    Layers,
} from "lucide-react";
import {
    getParentTreatmentId,
    isParentTreatment,
    useTreatmentStore,
} from "@/store/treatmentStore";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import ConsultationForm from "@/components/ConsultationModal";
import SEO from "@/components/SEO";

const TreatmentsPage = () => {
    const {
        treatments,
        allTreatments,
        categories,
        isLoadingList,
        error,
        fetchTreatments,
        fetchAllTreatmentsCatalog,
    } = useTreatmentStore();

    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    useEffect(() => {
        fetchAllTreatmentsCatalog();
    }, [fetchAllTreatmentsCatalog]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchTreatments({ category: selectedCategory, search: searchTerm });
        }, 250);
        return () => clearTimeout(timer);
    }, [selectedCategory, searchTerm, fetchTreatments]);

    const subTreatmentCountByParentId = useMemo(() => {
        const counts = new Map<string, number>();
        for (const item of allTreatments) {
            const parentId = getParentTreatmentId(item);
            if (parentId) {
                counts.set(parentId, (counts.get(parentId) ?? 0) + 1);
            }
        }
        return counts;
    }, [allTreatments]);

    const parentTreatments = useMemo(
        () => treatments.filter(isParentTreatment),
        [treatments]
    );

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <SEO
                title="Medical Treatments in India | Veramed Health Solutions"
                description="Explore specialized medical treatments in India including cancer care, liver and kidney transplants, cardiac surgery, bone marrow transplant, and orthopaedics."
            />

            <main className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-16">
                {/* Hero Banner */}
                <section className="bg-gradient-to-br from-[#0F2942] via-[#16324F] to-[#1E4369] text-white py-10 px-4 sm:px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold uppercase tracking-wider mb-3">
                            <Stethoscope className="w-3.5 h-3.5 text-cyan-300" />
                            <span>JCI & NABH Accredited Care</span>
                        </div>

                        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
                            Medical Treatments in India
                        </h1>
                        <p className="mt-2 text-sm sm:text-base text-slate-200 max-w-2xl">
                            Compare treatment options, indicative costs, hospital stay, and
                            connect directly with India’s top specialists.
                        </p>

                        {/* Search Input */}
                        <div className="mt-6 max-w-xl relative">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search treatments, procedures, or specialties..."
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
                            />
                        </div>
                    </div>
                </section>

                {/* Category Filter Tabs + Grid */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
                    {categories.length > 0 && (
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar mb-6">
                            <button
                                type="button"
                                onClick={() => setSelectedCategory("all")}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${selectedCategory === "all"
                                    ? "bg-[#16324F] border-[#16324F] text-white"
                                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                                    }`}
                            >
                                All Treatments
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${selectedCategory === cat
                                        ? "bg-[#16324F] border-[#16324F] text-white"
                                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}

                    {isLoadingList ? (
                        <div className="flex flex-col items-center justify-center py-16 text-slate-500">
                            <Loader2 className="w-7 h-7 animate-spin text-[#16324F] mb-2" />
                            <p className="text-sm font-medium">Loading treatments...</p>
                        </div>
                    ) : error ? (
                        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
                            <p className="text-sm text-red-700 font-medium mb-3">{error}</p>
                            <button
                                type="button"
                                onClick={() =>
                                    fetchTreatments({
                                        category: selectedCategory,
                                        search: searchTerm,
                                    })
                                }
                                className="px-4 py-2 rounded-lg bg-[#16324F] text-white text-xs font-semibold"
                            >
                                Retry
                            </button>
                        </div>
                    ) : parentTreatments.length === 0 ? (
                        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                            <p className="text-sm text-slate-600 mb-3">
                                No treatments matched your search.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedCategory("all");
                                    setSearchTerm("");
                                }}
                                className="px-4 py-2 rounded-lg bg-[#16324F] text-white text-xs font-semibold"
                            >
                                Reset Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {parentTreatments.map((item) => {
                                const subCount =
                                    item.subTreatments?.length ??
                                    subTreatmentCountByParentId.get(item._id) ??
                                    0;

                                return (
                                <article
                                    key={item._id}
                                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow"
                                >
                                    <div>
                                        <Link
                                            to={`/treatments/${item.slug}`}
                                            className="relative block aspect-[16/10] bg-slate-100 overflow-hidden"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                loading="lazy"
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                            />
                                            {subCount > 0 && (
                                                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                                                    <Layers className="w-3 h-3 text-cyan-300" />
                                                    <span>
                                                        {subCount}{" "}
                                                        {subCount === 1
                                                            ? "Sub-Treatment"
                                                            : "Sub-Treatments"}
                                                    </span>
                                                </span>
                                            )}
                                        </Link>

                                        <div className="p-4">
                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200/70 text-[10.5px] font-semibold text-blue-700">
                                                    {item.category}
                                                </span>
                                                {item.costRange && (
                                                    <span className="text-[11px] font-bold text-[#128C7E]">
                                                        {item.costRange}
                                                    </span>
                                                )}
                                            </div>

                                            <Link to={`/treatments/${item.slug}`}>
                                                <h2 className="text-base font-bold text-[#0F2942] hover:text-blue-700 transition-colors">
                                                    {item.title}
                                                </h2>
                                            </Link>
                                            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                                                {item.shortDescription}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="px-4 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                                        <Link
                                            to={`/treatments/${item.slug}`}
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16324F] hover:text-blue-700"
                                        >
                                            <span>View Details</span>
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>

                                        <button
                                            type="button"
                                            onClick={() => setIsModalOpen(true)}
                                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#16324F] text-white text-[11px] font-semibold active:scale-95"
                                        >
                                            <CalendarCheck className="w-3 h-3 text-cyan-300" />
                                            <span>Consult</span>
                                        </button>
                                    </div>
                                </article>
                                );
                            })}
                        </div>
                    )}
                </section>
            </main>

            <DialogContent className="sm:max-w-[480px] max-w-[94vw] rounded-2xl p-0 border-none overflow-hidden">
                <ConsultationForm onSuccess={() => setIsModalOpen(false)} />
            </DialogContent>
        </Dialog>
    );
};

export default TreatmentsPage;