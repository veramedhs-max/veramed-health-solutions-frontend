import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Award,
    Building2,
    CalendarCheck,
    CheckCircle2,
    ChevronDown,
    Clock,
    FileText,
    Globe2,
    GraduationCap,
    HeartHandshake,
    HelpCircle,
    MessageCircle,
    Plane,
    ShieldCheck,
    Sparkles,
    Stethoscope,
    Wallet,
} from "lucide-react";
import { useTreatmentStore } from "@/store/treatmentStore";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import ConsultationForm from "@/components/ConsultationModal";
import doctorFallbackImg from "@/assets/html study/doctor.jpg";
import treatmentFallbackImg from "@/assets/serviceSection.jpeg";
import SEO from "@/components/SEO";

const PATIENT_JOURNEY_STEPS = [
    {
        step: "01",
        title: "Medical Review",
        text: "Share reports for a free specialist evaluation within 24 hrs.",
        icon: FileText,
    },
    {
        step: "02",
        title: "Visa & Travel",
        text: "Official hospital invitation letter & fast-track visa support.",
        icon: Plane,
    },
    {
        step: "03",
        title: "Hospital Care",
        text: "Airport pickup, translator & priority admission in India.",
        icon: Stethoscope,
    },
    {
        step: "04",
        title: "Safe Recovery",
        text: "Post-discharge care and remote doctor follow-ups at home.",
        icon: HeartHandshake,
    },
];

const TreatmentDetailSkeleton = () => (
    <div className="min-h-screen bg-[#F4F7FA] animate-pulse pb-20">
        <div className="bg-white border-b border-slate-200 pt-6 pb-10 px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 lg:order-2">
                    <div className="aspect-[16/10] rounded-2xl bg-slate-200" />
                </div>
                <div className="lg:col-span-7 lg:order-1 space-y-4">
                    <div className="h-5 w-32 rounded-full bg-rose-100" />
                    <div className="h-9 w-3/4 rounded-xl bg-slate-200" />
                    <div className="h-4 w-full rounded bg-slate-200/80" />
                    <div className="h-4 w-2/3 rounded bg-slate-200/80" />
                    <div className="flex gap-3 pt-2">
                        <div className="h-11 w-44 rounded-full bg-rose-200" />
                        <div className="h-11 w-44 rounded-full bg-slate-200" />
                    </div>
                </div>
            </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
                <div
                    key={i}
                    className="h-24 rounded-2xl bg-white border border-slate-200 shadow-sm"
                />
            ))}
        </div>
    </div>
);

const TreatmentDetailPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const {
        selectedTreatment,
        isLoadingDetail,
        error,
        fetchTreatmentBySlug,
    } = useTreatmentStore();

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (slug) {
            fetchTreatmentBySlug(slug);
        }
    }, [slug, fetchTreatmentBySlug]);

    const handleWhatsApp = (customMessage?: string) => {
        const phone = selectedTreatment?.whatsappNumber || "919953306560";
        const text = encodeURIComponent(
            customMessage ||
            `Hello Veramed Health Solutions, I would like a free medical opinion and cost estimate for ${selectedTreatment?.title}.`
        );
        window.open(
            `https://wa.me/${phone}?text=${text}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    if (isLoadingDetail) {
        return <TreatmentDetailSkeleton />;
    }

    if (error || !selectedTreatment) {
        return (
            <div className="min-h-[70vh] bg-[#F4F7FA] flex flex-col items-center justify-center px-4 text-center">
                <div className="max-w-md w-full rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-[#C81018] flex items-center justify-center mx-auto mb-4">
                        <Stethoscope className="w-6 h-6" />
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 mb-2">
                        Treatment Not Found
                    </h1>
                    <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                        {error || "The requested treatment details could not be loaded."}
                    </p>
                    <Link
                        to="/treatments"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C81018] hover:bg-[#B00A11] text-white text-xs font-bold transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to All Treatments</span>
                    </Link>
                </div>
            </div>
        );
    }

    const relatedDoctors = selectedTreatment.relatedDoctors || [];
    const hasSnapshotStats = Boolean(
        selectedTreatment.costRange ||
        selectedTreatment.hospitalStay ||
        selectedTreatment.recoveryTime
    );

    const sectionLinks = [
        ...(selectedTreatment.overview ? [{ id: "overview", label: "Overview" }] : []),
        ...(selectedTreatment.procedures?.length
            ? [{ id: "procedures", label: "Procedures" }]
            : []),
        ...(relatedDoctors.length
            ? [{ id: "specialists", label: `Doctors (${relatedDoctors.length})` }]
            : []),
        { id: "journey", label: "Care Journey" },
        ...(selectedTreatment.faqs?.length ? [{ id: "faqs", label: "FAQs" }] : []),
    ];

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <SEO
                title={`${selectedTreatment.title} | Veramed Health Solutions`}
                description={selectedTreatment.shortDescription}
            />

            <main className="min-h-screen bg-[#F4F7FA] text-slate-900 pb-28 md:pb-16 font-sans">
                {/* ===================================================================
            1. CLEAN WHITE & CRIMSON EDITORIAL HERO BANNER
        ==================================================================== */}
                <section className="relative overflow-hidden bg-white border-b border-slate-200/90">
                    {/* Subtle Warm Crimson Ambient Tint */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                        <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-rose-100/50 blur-3xl" />
                        <div className="absolute -bottom-24 -left-20 w-64 h-64 rounded-full bg-slate-100/80 blur-3xl" />
                    </div>

                    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-6 sm:pt-6 sm:pb-8">
                        {/* Top Breadcrumb + Accreditation Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4 sm:mb-6">
                            <Link
                                to="/treatments"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F7FA] hover:bg-slate-200/70 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors"
                            >
                                <ArrowLeft className="w-3.5 h-3.5 text-[#C81018]" />
                                <span>All Treatments</span>
                            </Link>

                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-800">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                                <span>JCI &amp; NABH Accredited</span>
                            </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
                            {/* Treatment Photo Frame */}
                            <div className="lg:col-span-5 lg:order-2">
                                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-[0_14px_30px_-12px_rgba(15,23,42,0.18)]">
                                    <img
                                        src={selectedTreatment.image || treatmentFallbackImg}
                                        alt={selectedTreatment.title}
                                        onError={(e) => {
                                            (e.currentTarget as HTMLImageElement).src =
                                                treatmentFallbackImg;
                                        }}
                                        className="w-full h-full object-cover"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 to-transparent"
                                    />
                                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[10.5px] font-bold shadow-sm">
                                            <Globe2 className="w-3 h-3 text-[#C81018]" />
                                            <span>15+ Countries Served</span>
                                        </span>
                                        <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[10.5px] font-semibold text-white">
                                            24/7 Care Desk
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Hero Copy & CTAs */}
                            <div className="lg:col-span-7 lg:order-1">
                                {selectedTreatment.category && (
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[10.5px] font-bold uppercase tracking-wider text-[#C81018] mb-2.5">
                                        <Sparkles className="w-3 h-3 text-[#C81018]" />
                                        <span>{selectedTreatment.category}</span>
                                    </div>
                                )}

                                <h1 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900 leading-[1.18] tracking-tight">
                                    {selectedTreatment.title}
                                </h1>

                                <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
                                    {selectedTreatment.shortDescription}
                                </p>

                                <div className="mt-5 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(true)}
                                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#D9141C] to-[#B00A11] hover:brightness-105 text-white text-xs sm:text-sm font-bold shadow-[0_8px_20px_-6px_rgba(200,16,24,0.48)] active:scale-[0.98] transition-all"
                                    >
                                        <CalendarCheck className="w-4 h-4 shrink-0" />
                                        <span>Book a Free Consultation</span>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleWhatsApp()}
                                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-emerald-50/50 border border-slate-300 text-slate-900 text-xs sm:text-sm font-bold shadow-sm active:scale-[0.98] transition-all"
                                    >
                                        <MessageCircle className="w-4 h-4 text-[#128C7E] shrink-0" />
                                        <span>WhatsApp Free Opinion</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ===================================================================
            2. CLINICAL SNAPSHOT KPI CARDS
        ==================================================================== */}
                {hasSnapshotStats && (
                    <section
                        aria-label="Key Treatment Snapshot"
                        className="max-w-6xl mx-auto px-4 sm:px-6 mt-5"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                            {selectedTreatment.costRange && (
                                <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-emerald-600 p-4 shadow-sm flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center shrink-0">
                                        <Wallet className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                                            Estimated Cost
                                        </span>
                                        <span className="block text-[15px] font-extrabold text-slate-900 mt-0.5 truncate">
                                            {selectedTreatment.costRange}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {selectedTreatment.hospitalStay && (
                                <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-slate-800 p-4 shadow-sm flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center shrink-0">
                                        <Building2 className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                                            Hospital Stay
                                        </span>
                                        <span className="block text-[15px] font-extrabold text-slate-900 mt-0.5 truncate">
                                            {selectedTreatment.hospitalStay}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {selectedTreatment.recoveryTime && (
                                <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-[#C81018] p-4 shadow-sm flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/70 text-[#C81018] flex items-center justify-center shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                                            Total Stay in India
                                        </span>
                                        <span className="block text-[15px] font-extrabold text-slate-900 mt-0.5 truncate">
                                            {selectedTreatment.recoveryTime}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* ===================================================================
            3. SECTION QUICK-JUMP NAVIGATION PILLS
        ==================================================================== */}
                <nav
                    aria-label="Treatment Page Sections"
                    className="max-w-6xl mx-auto px-4 sm:px-6 mt-5 mb-5"
                >
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                        {sectionLinks.map((tab) => (
                            <a
                                key={tab.id}
                                href={`#${tab.id}`}
                                className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#C81018]/60 hover:text-[#C81018] text-xs font-semibold text-slate-800 whitespace-nowrap shadow-sm transition-colors shrink-0"
                            >
                                {tab.label}
                            </a>
                        ))}
                    </div>
                </nav>

                {/* ===================================================================
            4. MAIN CONTENT GRID (LEFT DETAILS + RIGHT STICKY CONCIERGE)
        ==================================================================== */}
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* LEFT / MAIN COLUMN */}
                    <div className="lg:col-span-8 space-y-5">
                        {/* Overview */}
                        {selectedTreatment.overview && (
                            <section
                                id="overview"
                                className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6 scroll-mt-24"
                            >
                                <div className="flex items-center gap-2.5 mb-3">
                                    <span className="w-1 h-5 rounded-full bg-[#C81018]" />
                                    <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">
                                        Clinical Overview
                                    </h2>
                                </div>
                                <p className="text-sm text-slate-600 leading-[1.75] whitespace-pre-line">
                                    {selectedTreatment.overview}
                                </p>
                            </section>
                        )}

                        {/* Procedures Covered */}
                        {selectedTreatment.procedures?.length > 0 && (
                            <section
                                id="procedures"
                                className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6 scroll-mt-24"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-1 h-5 rounded-full bg-[#128C7E]" />
                                        <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">
                                            Procedures Included
                                        </h2>
                                    </div>
                                    <span className="px-2.5 py-1 rounded-full bg-[#F4F7FA] border border-slate-200 text-[11px] font-bold text-slate-800">
                                        {selectedTreatment.procedures.length} Procedures
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    {selectedTreatment.procedures.map((proc) => (
                                        <div
                                            key={proc}
                                            className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F4F7FA] border border-slate-200/80"
                                        >
                                            <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />
                                            <span className="text-xs sm:text-[13px] font-medium text-slate-800 leading-snug">
                                                {proc}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Top Related Specialists */}
                        <section
                            id="specialists"
                            className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6 scroll-mt-24"
                        >
                            <div className="mb-4">
                                <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#C81018] mb-1">
                                    <Award className="w-3.5 h-3.5" />
                                    <span>Accredited Medical Faculty</span>
                                </div>
                                <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">
                                    Top Specialists for {selectedTreatment.title}
                                </h2>
                            </div>

                            {relatedDoctors.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {relatedDoctors.map((doc) => (
                                        <article
                                            key={doc._id}
                                            className="rounded-2xl border border-slate-200 bg-[#F4F7FA]/75 p-4 flex flex-col justify-between hover:border-[#C81018]/40 hover:shadow-md transition-all"
                                        >
                                            <div>
                                                <div className="flex gap-3.5 items-start">
                                                    <div className="relative w-[72px] h-[88px] rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0 shadow-sm">
                                                        <img
                                                            src={doc.image || doctorFallbackImg}
                                                            alt={doc.name}
                                                            loading="lazy"
                                                            onError={(e) => {
                                                                (e.currentTarget as HTMLImageElement).src =
                                                                    doctorFallbackImg;
                                                            }}
                                                            className="w-full h-full object-cover object-top"
                                                        />
                                                        {doc.experience && (
                                                            <span className="absolute bottom-1 left-1 right-1 text-center py-0.5 rounded bg-slate-900/90 text-[9px] font-bold text-white">
                                                                {doc.experience}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <h3 className="text-sm font-bold text-slate-900 leading-snug truncate">
                                                            {doc.name}
                                                        </h3>
                                                        <p className="text-[11px] font-semibold text-[#C81018] leading-snug line-clamp-2 mt-0.5">
                                                            {doc.designation}
                                                        </p>

                                                        {doc.qualification && (
                                                            <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-600">
                                                                <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                                                <span className="truncate">
                                                                    {doc.qualification}
                                                                </span>
                                                            </div>
                                                        )}

                                                        <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-800 font-semibold">
                                                            <Building2 className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                                                            <span className="truncate">
                                                                {doc.hospital}
                                                                {doc.city ? `, ${doc.city}` : ""}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {(doc.expertise?.length > 0 || doc.procedures) && (
                                                    <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-1.5">
                                                        <div className="flex flex-wrap gap-1">
                                                            {doc.expertise?.slice(0, 2).map((skill) => (
                                                                <span
                                                                    key={skill}
                                                                    className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-medium text-slate-700"
                                                                >
                                                                    {skill}
                                                                </span>
                                                            ))}
                                                        </div>
                                                        {doc.procedures && (
                                                            <span className="text-[10px] font-bold text-[#C81018] bg-rose-50 border border-rose-200/70 px-2 py-0.5 rounded-md">
                                                                {doc.procedures}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="mt-3 pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setIsModalOpen(true)}
                                                    className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-full bg-[#C81018] hover:bg-[#B00A11] text-white text-[11px] font-bold active:scale-95 transition-all"
                                                >
                                                    <CalendarCheck className="w-3.5 h-3.5" />
                                                    <span>Book Consult</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleWhatsApp(
                                                            `Hello Veramed Health Solutions, I would like a medical opinion with ${doc.name} (${doc.hospital}) regarding ${selectedTreatment.title}.`
                                                        )
                                                    }
                                                    className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-full bg-white hover:bg-emerald-50 border border-slate-300 text-slate-900 text-[11px] font-bold active:scale-95 transition-all"
                                                >
                                                    <MessageCircle className="w-3.5 h-3.5 text-[#128C7E]" />
                                                    <span>Free Opinion</span>
                                                </button>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-xl bg-[#F4F7FA] border border-slate-200 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">
                                            Get Matched With Leading {selectedTreatment.title}{" "}
                                            Specialists
                                        </p>
                                        <p className="text-xs text-slate-600 mt-0.5">
                                            Our medical team pairs you with department heads across
                                            Medanta, Apollo, Fortis, Max &amp; Artemis.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(true)}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C81018] hover:bg-[#B00A11] text-white text-xs font-bold shrink-0 active:scale-95"
                                    >
                                        <span>Match Me Now</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            )}
                        </section>

                        {/* 4-Step International Care Journey */}
                        <section
                            id="journey"
                            className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6 scroll-mt-24"
                        >
                            <div className="flex items-center gap-2.5 mb-4">
                                <span className="w-1 h-5 rounded-full bg-[#C81018]" />
                                <div>
                                    <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">
                                        How Veramed Supports Your Journey
                                    </h2>
                                    <p className="text-xs text-slate-500">
                                        End-to-end care from your home country through safe recovery
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {PATIENT_JOURNEY_STEPS.map((item) => {
                                    const StepIcon = item.icon;
                                    return (
                                        <div
                                            key={item.step}
                                            className="rounded-xl border border-slate-200/80 bg-[#F4F7FA] p-3.5 flex items-start gap-3"
                                        >
                                            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200/80 text-[#C81018] flex items-center justify-center shrink-0">
                                                <StepIcon className="w-4 h-4" />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="text-[10px] font-extrabold text-[#C81018]">
                                                        STEP {item.step}
                                                    </span>
                                                    <span className="text-xs font-bold text-slate-900">
                                                        • {item.title}
                                                    </span>
                                                </div>
                                                <p className="mt-1 text-[11.5px] text-slate-600 leading-snug">
                                                    {item.text}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Frequently Asked Questions */}
                        {selectedTreatment.faqs?.length > 0 && (
                            <section
                                id="faqs"
                                className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6 scroll-mt-24"
                            >
                                <div className="flex items-center justify-between gap-2 mb-4">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-1 h-5 rounded-full bg-slate-800" />
                                        <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">
                                            Frequently Asked Questions
                                        </h2>
                                    </div>
                                    <HelpCircle className="w-5 h-5 text-slate-400 shrink-0" />
                                </div>

                                <div className="space-y-2.5">
                                    {selectedTreatment.faqs.map((faq, idx) => {
                                        const isOpen = openFaqIndex === idx;
                                        return (
                                            <div
                                                key={faq.question}
                                                className={`rounded-xl border transition-colors ${isOpen
                                                    ? "border-slate-300 bg-[#F4F7FA]"
                                                    : "border-slate-200 bg-white"
                                                    }`}
                                            >
                                                <button
                                                    type="button"
                                                    aria-expanded={isOpen}
                                                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                                                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-bold text-slate-900"
                                                >
                                                    <span>{faq.question}</span>
                                                    <ChevronDown
                                                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#C81018]" : ""
                                                            }`}
                                                    />
                                                </button>
                                                {isOpen && (
                                                    <div className="px-4 pb-3.5 pt-0.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed border-t border-slate-200/70">
                                                        {faq.answer}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* RIGHT STICKY CONCIERGE SIDEBAR (Desktop — Clean White + Crimson Accent) */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                        <div className="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-[#C81018] p-5 sm:p-6 shadow-md">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[10px] font-bold uppercase tracking-wider text-[#C81018] mb-3">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#C81018]" />
                                <span>Free Concierge Evaluation</span>
                            </span>

                            <h3 className="font-serif text-xl font-bold text-slate-900 leading-snug">
                                Get a Personalized {selectedTreatment.title} Plan
                            </h3>
                            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                                Send your latest medical reports to receive an official hospital
                                treatment quote, doctor recommendation &amp; visa letter within
                                24 hours.
                            </p>

                            <ul className="mt-4 space-y-2 text-xs text-slate-700">
                                {[
                                    "Zero consultation or coordination fee",
                                    "Direct hospital billing — no hidden markups",
                                    "Dedicated Arabic, Russian, French & Swahili desk",
                                ].map((point) => (
                                    <li key={point} className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-5 space-y-2.5">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(true)}
                                    className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-[#D9141C] to-[#B00A11] hover:brightness-105 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all"
                                >
                                    <CalendarCheck className="w-4 h-4" />
                                    <span>Request Treatment Estimate</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleWhatsApp()}
                                    className="w-full py-3 px-4 rounded-full bg-[#F4F7FA] hover:bg-emerald-50/60 border border-slate-300 text-slate-900 text-xs font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                                >
                                    <MessageCircle className="w-4 h-4 text-[#128C7E]" />
                                    <span>Chat on WhatsApp (+91 99533 06560)</span>
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>

                {/* ===================================================================
            5. STICKY MOBILE CONVERSION ACTION BAR
        ==================================================================== */}
                <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-slate-200 px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.08)]">
                    <div className="grid grid-cols-2 gap-2.5">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="py-2.5 px-3 rounded-full bg-gradient-to-r from-[#D9141C] to-[#B00A11] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
                        >
                            <CalendarCheck className="w-4 h-4 shrink-0" />
                            <span>Book Consult</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleWhatsApp()}
                            className="py-2.5 px-3 rounded-full bg-white border border-slate-300 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
                        >
                            <MessageCircle className="w-4 h-4 text-[#128C7E] shrink-0" />
                            <span>WhatsApp Opinion</span>
                        </button>
                    </div>
                </div>
            </main>

            <DialogContent className="sm:max-w-[480px] max-w-[94vw] rounded-2xl p-0 border-none overflow-hidden">
                <ConsultationForm onSuccess={() => setIsModalOpen(false)} />
            </DialogContent>
        </Dialog>
    );
};

export default TreatmentDetailPage;
