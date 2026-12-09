// import { useEffect, useMemo, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//     ArrowLeft,
//     ArrowRight,
//     ArrowUpRight,
//     Building2,
//     CalendarCheck,
//     Check,
//     ChevronDown,
//     ChevronRight,
//     Clock,
//     FileCheck2,
//     GraduationCap,
//     Layers,
//     MessageCircle,
//     PlaneTakeoff,
//     ShieldCheck,
//     Stethoscope,
//     Wallet,
// } from "lucide-react";

// import {
//     getParentTreatmentId,
//     useTreatmentStore,
//     type TreatmentItem,
// } from "@/store/treatmentStore";
// import { Dialog, DialogContent } from "@/components/ui/dialog";
// import ConsultationForm from "@/components/ConsultationModal";
// import doctorFallbackImg from "@/assets/html study/doctor.jpg";
// import treatmentFallbackImg from "@/assets/serviceSection.jpeg";
// import SEO from "@/components/SEO";

// const PRE_TRAVEL_CHECKLIST = [
//     {
//         title: "Medical Reports & Imaging",
//         detail: "Recent scans, biopsy/lab results, and current prescription summary for specialist review.",
//         Icon: FileCheck2,
//     },
//     {
//         title: "Medical Visa & Invitation",
//         detail: "Official hospital visa invitation letter issued within 24 hours after passport copy submission.",
//         Icon: PlaneTakeoff,
//     },
//     {
//         title: "On-Ground Care Coordinator",
//         detail: "Airport pickup, interpreter support, priority admission, and direct hospital billing.",
//         Icon: ShieldCheck,
//     },
// ] as const;

// const SubTreatmentSkeleton = () => (
//     <div className="min-h-screen bg-[#F7F9FA] pb-20 animate-pulse">
//         <div className="bg-[#111827] pt-6 pb-12 px-4">
//             <div className="max-w-5xl mx-auto space-y-5">
//                 <div className="h-4 w-56 rounded bg-white/15" />
//                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
//                     <div className="lg:col-span-7 space-y-3">
//                         <div className="h-5 w-40 rounded-full bg-rose-500/30" />
//                         <div className="h-9 w-4/5 rounded-lg bg-white/20" />
//                         <div className="h-4 w-full rounded bg-white/15" />
//                         <div className="h-4 w-2/3 rounded bg-white/15" />
//                     </div>
//                     <div className="lg:col-span-5">
//                         <div className="aspect-[16/10] rounded-2xl bg-white/10" />
//                     </div>
//                 </div>
//             </div>
//         </div>
//         <div className="max-w-5xl mx-auto px-4 -mt-6">
//             <div className="h-24 rounded-2xl bg-white border border-slate-200 shadow-sm" />
//         </div>
//     </div>
// );

// const SubTreatmentDetailPage = () => {
//     const { parentSlug, subSlug } = useParams<{
//         parentSlug: string;
//         subSlug: string;
//     }>();

//     const {
//         selectedTreatment,
//         allTreatments,
//         isLoadingDetail,
//         error,
//         fetchTreatmentBySlug,
//         fetchAllTreatmentsCatalog,
//     } = useTreatmentStore();

//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

//     useEffect(() => {
//         window.scrollTo({ top: 0, behavior: "instant" });
//         fetchAllTreatmentsCatalog(true);
//         if (subSlug) {
//             fetchTreatmentBySlug(subSlug);
//         }
//     }, [subSlug, fetchTreatmentBySlug, fetchAllTreatmentsCatalog]);

//     // Fallback lookup from catalog if selectedTreatment hasn't populated yet
//     const activeSubTreatment = useMemo<TreatmentItem | null>(() => {
//         if (selectedTreatment && selectedTreatment.slug === subSlug) {
//             return selectedTreatment;
//         }
//         if (subSlug) {
//             return allTreatments.find((item) => item.slug === subSlug) ?? null;
//         }
//         return null;
//     }, [selectedTreatment, allTreatments, subSlug]);

//     // Resolve parent treatment metadata
//     const parentTreatment = useMemo<{
//         _id?: string;
//         slug: string;
//         title: string;
//         image?: string;
//     }>(() => {
//         if (parentSlug) {
//             const fromCatalog = allTreatments.find(
//                 (t) => t.slug === parentSlug
//             );
//             if (fromCatalog) {
//                 return {
//                     _id: fromCatalog._id,
//                     slug: fromCatalog.slug,
//                     title: fromCatalog.title,
//                     image: fromCatalog.image,
//                 };
//             }
//         }

//         if (activeSubTreatment) {
//             const parentRef = activeSubTreatment.parentTreatment;
//             if (
//                 parentRef &&
//                 typeof parentRef === "object" &&
//                 parentRef.slug &&
//                 parentRef.title
//             ) {
//                 return {
//                     _id: parentRef._id,
//                     slug: parentRef.slug,
//                     title: parentRef.title,
//                 };
//             }

//             const parentId = getParentTreatmentId(activeSubTreatment);
//             if (parentId) {
//                 const matched = allTreatments.find((t) => t._id === parentId);
//                 if (matched) {
//                     return {
//                         _id: matched._id,
//                         slug: matched.slug,
//                         title: matched.title,
//                         image: matched.image,
//                     };
//                 }
//             }
//         }

//         const humanized = (parentSlug || "treatments")
//             .replace(/-/g, " ")
//             .replace(/\b\w/g, (char) => char.toUpperCase());

//         return {
//             slug: parentSlug || "",
//             title: humanized,
//         };
//     }, [parentSlug, allTreatments, activeSubTreatment]);

//     // Sibling sub-treatments under the same parent
//     const siblingSubTreatments = useMemo<TreatmentItem[]>(() => {
//         if (!activeSubTreatment) return [];
//         const parentId =
//             parentTreatment._id ?? getParentTreatmentId(activeSubTreatment);
//         if (!parentId) return [];

//         return allTreatments
//             .filter(
//                 (item) =>
//                     item._id !== activeSubTreatment._id &&
//                     getParentTreatmentId(item) === parentId
//             )
//             .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
//     }, [activeSubTreatment, allTreatments, parentTreatment._id]);

//     const handleWhatsApp = (customMessage?: string) => {
//         const phone = activeSubTreatment?.whatsappNumber || "919953306560";
//         const text = encodeURIComponent(
//             customMessage ||
//                 `Hello Veramed Health Solutions, I would like a doctor opinion and hospital cost estimate for ${activeSubTreatment?.title}.`
//         );
//         window.open(
//             `https://wa.me/${phone}?text=${text}`,
//             "_blank",
//             "noopener,noreferrer"
//         );
//     };

//     if (isLoadingDetail && !activeSubTreatment) {
//         return <SubTreatmentSkeleton />;
//     }

//     if (error && !activeSubTreatment) {
//         return (
//             <div className="min-h-[70vh] bg-[#F7F9FA] flex flex-col items-center justify-center px-4 text-center">
//                 <div className="max-w-md w-full rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
//                     <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-[#C81018] flex items-center justify-center mx-auto mb-4">
//                         <Stethoscope className="w-6 h-6" />
//                     </div>
//                     <h1 className="text-xl font-bold text-slate-900 mb-2">
//                         Procedure Details Unavailable
//                     </h1>
//                     <p className="text-sm text-slate-600 mb-6 leading-relaxed">
//                         {error ||
//                             "We couldn't find the requested sub-treatment procedure."}
//                     </p>
//                     <Link
//                         to={
//                             parentTreatment.slug
//                                 ? `/treatments/${parentTreatment.slug}`
//                                 : "/treatments"
//                         }
//                         className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C81018] hover:bg-[#AE0D14] text-white text-xs font-bold transition-all"
//                     >
//                         <ArrowLeft className="w-4 h-4" />
//                         <span>Back to {parentTreatment.title}</span>
//                     </Link>
//                 </div>
//             </div>
//         );
//     }

//     if (!activeSubTreatment) {
//         return <SubTreatmentSkeleton />;
//     }

//     const relatedDoctors = activeSubTreatment.relatedDoctors ?? [];
//     const hasMetrics = Boolean(
//         activeSubTreatment.costRange ||
//             activeSubTreatment.hospitalStay ||
//             activeSubTreatment.recoveryTime
//     );

//     return (
//         <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//             <SEO
//                 title={`${activeSubTreatment.title} — ${parentTreatment.title} | Veramed Health Solutions`}
//                 description={activeSubTreatment.shortDescription}
//             />

//             <main className="min-h-screen bg-[#F7F9FA] text-slate-900 pb-28 md:pb-16 font-sans">
//                 {/* ===================================================================
//                     1. DARK CLINICAL DOSSIER HERO (Distinct Sub-Treatment Identity)
//                 ==================================================================== */}
//                 <section className="relative overflow-hidden bg-gradient-to-br from-[#111827] via-[#1A2234] to-[#111827] text-white">
//                     {/* Crimson Top Hairline + Subtle Ambient Glow */}
//                     <div
//                         aria-hidden="true"
//                         className="h-1 w-full bg-gradient-to-r from-[#C81018] via-[#E11D27] to-[#128C7E]"
//                     />
//                     <div
//                         aria-hidden="true"
//                         className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C81018]/18 blur-3xl"
//                     />
//                     <div
//                         aria-hidden="true"
//                         className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#128C7E]/15 blur-3xl"
//                     />

//                     <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-14 sm:pt-7 sm:pb-16">
//                         {/* Hierarchical 3-Level Breadcrumb */}
//                         <nav
//                             aria-label="Breadcrumb"
//                             className="flex flex-wrap items-center justify-between gap-2 mb-5"
//                         >
//                             <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
//                                 <li>
//                                     <Link
//                                         to="/treatments"
//                                         className="hover:text-white transition-colors"
//                                     >
//                                         Treatments
//                                     </Link>
//                                 </li>
//                                 <li aria-hidden="true">
//                                     <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
//                                 </li>
//                                 <li>
//                                     <Link
//                                         to={`/treatments/${parentTreatment.slug}`}
//                                         className="font-semibold text-rose-300 hover:text-white transition-colors"
//                                     >
//                                         {parentTreatment.title}
//                                     </Link>
//                                 </li>
//                             </ol>

//                             <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-300">
//                                 <ShieldCheck className="w-3.5 h-3.5" />
//                                 <span>JCI &amp; NABH Centers</span>
//                             </span>
//                         </nav>

//                         {/* Split Procedure Dossier Header */}
//                         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">
//                             {/* Left: Procedure Title & Summary */}
//                             <div className="lg:col-span-7">
//                                 <div className="inline-flex items-center gap-2 mb-3">
//                                     <span className="h-[2px] w-5 rounded-full bg-[#E11D27]" />
//                                     <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-rose-300">
//                                         Specialized Procedure ·{" "}
//                                         {activeSubTreatment.category ||
//                                             "Clinical Care"}
//                                     </span>
//                                 </div>

//                                 <h1 className="font-serif text-[clamp(26px,6.5vw,40px)] font-bold leading-[1.14] tracking-tight text-white">
//                                     {activeSubTreatment.title}
//                                 </h1>

//                                 <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-[1.68] max-w-xl">
//                                     {activeSubTreatment.shortDescription}
//                                 </p>

//                                 <div className="mt-5 flex flex-wrap items-center gap-2.5">
//                                     <button
//                                         type="button"
//                                         onClick={() => setIsModalOpen(true)}
//                                         className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C81018] hover:bg-[#AE0D14] px-5 py-2.5 text-xs sm:text-[13px] font-bold text-white shadow-[0_10px_22px_-8px_rgba(200,16,24,0.65)] active:scale-[0.98] transition-all"
//                                     >
//                                         <CalendarCheck className="w-4 h-4 shrink-0" />
//                                         <span>Get Exact Hospital Quote</span>
//                                     </button>

//                                     <button
//                                         type="button"
//                                         onClick={() => handleWhatsApp()}
//                                         className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-white active:scale-[0.98] transition-all"
//                                     >
//                                         <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
//                                         <span>Share Reports on WhatsApp</span>
//                                     </button>
//                                 </div>
//                             </div>

//                             {/* Right: Framed Clinical Visual */}
//                             <div className="lg:col-span-5">
//                                 <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 bg-slate-800 shadow-2xl">
//                                     <img
//                                         src={
//                                             activeSubTreatment.image ||
//                                             parentTreatment.image ||
//                                             treatmentFallbackImg
//                                         }
//                                         alt={activeSubTreatment.title}
//                                         onError={(e) => {
//                                             (
//                                                 e.currentTarget as HTMLImageElement
//                                             ).src = treatmentFallbackImg;
//                                         }}
//                                         className="h-full w-full object-cover"
//                                     />
//                                     <div
//                                         aria-hidden="true"
//                                         className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent"
//                                     />
//                                     <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[10.5px] font-semibold text-white/90">
//                                         <span>India Accredited Hospitals</span>
//                                         <span className="rounded-full bg-[#128C7E] px-2.5 py-0.5 text-[10px] font-bold text-white">
//                                             Direct Hospital Billing
//                                         </span>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </section>

//                 {/* ===================================================================
//                     2. OVERLAPPING ARCHITECTURAL PROCEDURE FACT STRIP
//                 ==================================================================== */}
//                 {hasMetrics && (
//                     <section
//                         aria-label="Procedure Facts"
//                         className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 -mt-8"
//                     >
//                         <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90 rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_32px_-16px_rgba(15,23,42,0.25)]">
//                             {activeSubTreatment.costRange && (
//                                 <div className="flex items-center gap-3.5 p-4 sm:p-5">
//                                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF7F6] text-[#128C7E]">
//                                         <Wallet className="w-5 h-5" />
//                                     </div>
//                                     <div className="min-w-0">
//                                         <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
//                                             Indicative Package Cost
//                                         </dt>
//                                         <dd className="mt-0.5 font-serif text-[18px] font-bold text-slate-900 truncate">
//                                             {activeSubTreatment.costRange}
//                                         </dd>
//                                     </div>
//                                 </div>
//                             )}

//                             {activeSubTreatment.hospitalStay && (
//                                 <div className="flex items-center gap-3.5 p-4 sm:p-5">
//                                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
//                                         <Building2 className="w-5 h-5" />
//                                     </div>
//                                     <div className="min-w-0">
//                                         <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
//                                             In-Hospital Admission
//                                         </dt>
//                                         <dd className="mt-0.5 font-serif text-[18px] font-bold text-slate-900 truncate">
//                                             {activeSubTreatment.hospitalStay}
//                                         </dd>
//                                     </div>
//                                 </div>
//                             )}

//                             {activeSubTreatment.recoveryTime && (
//                                 <div className="flex items-center gap-3.5 p-4 sm:p-5">
//                                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-[#C81018]">
//                                         <Clock className="w-5 h-5" />
//                                     </div>
//                                     <div className="min-w-0">
//                                         <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
//                                             Recommended Stay in India
//                                         </dt>
//                                         <dd className="mt-0.5 font-serif text-[18px] font-bold text-slate-900 truncate">
//                                             {activeSubTreatment.recoveryTime}
//                                         </dd>
//                                     </div>
//                                 </div>
//                             )}
//                         </dl>
//                     </section>
//                 )}

//                 {/* ===================================================================
//                     3. TWO-COLUMN PROCEDURE DOSSIER BODY
//                 ==================================================================== */}
//                 <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
//                     {/* LEFT CLINICAL BRIEF COLUMN */}
//                     <div className="lg:col-span-8 space-y-6">
//                         {/* A. Clinical Brief */}
//                         {(activeSubTreatment.overview ||
//                             activeSubTreatment.shortDescription) && (
//                             <article className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
//                                 <div className="flex items-center gap-2 mb-2">
//                                     <span
//                                         aria-hidden="true"
//                                         className="h-[2px] w-5 rounded-full bg-[#C81018]"
//                                     />
//                                     <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
//                                         Clinical Brief
//                                     </span>
//                                 </div>

//                                 <h2 className="font-serif text-xl sm:text-[22px] font-bold text-slate-900">
//                                     About {activeSubTreatment.title}
//                                 </h2>

//                                 <p className="mt-3 text-[13.5px] sm:text-sm text-slate-600 leading-[1.78] whitespace-pre-line">
//                                     {activeSubTreatment.overview ||
//                                         `${activeSubTreatment.shortDescription} Coordinated under our ${parentTreatment.title} program across India’s leading JCI & NABH accredited tertiary centers, with comprehensive pre-arrival evaluation, dedicated surgical teams, and end-to-end international patient assistance.`}
//                                 </p>
//                             </article>
//                         )}

//                         {/* B. Numbered Clinical & Surgical Techniques */}
//                         {activeSubTreatment.procedures?.length > 0 && (
//                             <article className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
//                                 <div
//                                     aria-hidden="true"
//                                     className="h-[3px] w-full bg-[#C81018]"
//                                 />
//                                 <div className="p-5 sm:p-6">
//                                     <div className="flex items-end justify-between gap-2 pb-4 border-b border-slate-100">
//                                         <div>
//                                             <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#128C7E]">
//                                                 Surgical &amp; Clinical Scope
//                                             </span>
//                                             <h2 className="mt-1 font-serif text-xl font-bold text-slate-900">
//                                                 Techniques &amp; Options Available
//                                             </h2>
//                                         </div>
//                                         <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10.5px] font-bold text-slate-700">
//                                             {activeSubTreatment.procedures.length}{" "}
//                                             Options
//                                         </span>
//                                     </div>

//                                     <ol className="divide-y divide-slate-100">
//                                         {activeSubTreatment.procedures.map(
//                                             (proc, idx) => (
//                                                 <li
//                                                     key={proc}
//                                                     className="flex items-center justify-between gap-3 py-3.5 first:pt-4 last:pb-1"
//                                                 >
//                                                     <div className="flex items-center gap-3.5 min-w-0">
//                                                         <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-50 border border-rose-200/80 font-serif text-xs font-bold text-[#C81018]">
//                                                             {String(
//                                                                 idx + 1
//                                                             ).padStart(2, "0")}
//                                                         </span>
//                                                         <span className="text-[13.5px] font-semibold text-slate-900 leading-snug">
//                                                             {proc}
//                                                         </span>
//                                                     </div>

//                                                     <Check
//                                                         aria-hidden="true"
//                                                         className="w-4 h-4 text-[#128C7E] shrink-0"
//                                                     />
//                                                 </li>
//                                             )
//                                         )}
//                                     </ol>
//                                 </div>
//                             </article>
//                         )}

//                         {/* C. Pre-Travel Patient Preparation Checklist */}
//                         <article className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
//                             <div className="flex items-center gap-2 mb-1.5">
//                                 <span
//                                     aria-hidden="true"
//                                     className="h-[2px] w-5 rounded-full bg-[#128C7E]"
//                                 />
//                                 <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#128C7E]">
//                                     Before You Travel
//                                 </span>
//                             </div>
//                             <h2 className="font-serif text-xl font-bold text-slate-900">
//                                 Patient Preparation &amp; Coordination
//                             </h2>

//                             <div className="mt-4 space-y-3">
//                                 {PRE_TRAVEL_CHECKLIST.map((item) => {
//                                     const Icon = item.Icon;
//                                     return (
//                                         <div
//                                             key={item.title}
//                                             className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-[#F9FAFB] p-3.5"
//                                         >
//                                             <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200/80 text-[#C81018] shadow-2xs">
//                                                 <Icon className="w-4 h-4" />
//                                             </div>
//                                             <div className="min-w-0">
//                                                 <h3 className="text-[13.5px] font-bold text-slate-900">
//                                                     {item.title}
//                                                 </h3>
//                                                 <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
//                                                     {item.detail}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     );
//                                 })}
//                             </div>
//                         </article>

//                         {/* D. Leading Surgeons / Specialists */}
//                         {relatedDoctors.length > 0 && (
//                             <article className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
//                                 <div className="flex items-center gap-2 mb-1.5">
//                                     <span
//                                         aria-hidden="true"
//                                         className="h-[2px] w-5 rounded-full bg-[#C81018]"
//                                     />
//                                     <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
//                                         Specialist Faculty
//                                     </span>
//                                 </div>
//                                 <h2 className="font-serif text-xl font-bold text-slate-900 mb-4">
//                                     Recommended Specialists
//                                 </h2>

//                                 <div className="space-y-3">
//                                     {relatedDoctors.map((doc) => (
//                                         <div
//                                             key={doc._id}
//                                             className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 rounded-2xl border border-slate-200/85 bg-[#FAFBFB] p-3.5"
//                                         >
//                                             <div className="flex items-center gap-3.5 min-w-0">
//                                                 <img
//                                                     src={
//                                                         doc.image ||
//                                                         doctorFallbackImg
//                                                     }
//                                                     alt={doc.name}
//                                                     loading="lazy"
//                                                     onError={(e) => {
//                                                         (
//                                                             e.currentTarget as HTMLImageElement
//                                                         ).src = doctorFallbackImg;
//                                                     }}
//                                                     className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover object-top bg-white"
//                                                 />
//                                                 <div className="min-w-0">
//                                                     <h3 className="text-sm font-bold text-slate-900 truncate">
//                                                         {doc.name}
//                                                     </h3>
//                                                     <p className="text-xs font-semibold text-[#C81018] line-clamp-1">
//                                                         {doc.designation}
//                                                     </p>
//                                                     {doc.qualification && (
//                                                         <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500 truncate">
//                                                             <GraduationCap className="w-3.5 h-3.5 shrink-0" />
//                                                             <span className="truncate">
//                                                                 {
//                                                                     doc.qualification
//                                                                 }
//                                                             </span>
//                                                         </p>
//                                                     )}
//                                                     <p className="mt-0.5 text-[11.5px] font-semibold text-slate-700 truncate">
//                                                         {doc.hospital}
//                                                         {doc.city
//                                                             ? `, ${doc.city}`
//                                                             : ""}
//                                                     </p>
//                                                 </div>
//                                             </div>

//                                             <div className="flex sm:flex-col gap-2 shrink-0">
//                                                 <button
//                                                     type="button"
//                                                     onClick={() =>
//                                                         setIsModalOpen(true)
//                                                     }
//                                                     className="flex-1 sm:flex-none rounded-lg bg-[#C81018] hover:bg-[#AE0D14] px-3 py-2 text-[11px] font-bold text-white transition-colors"
//                                                 >
//                                                     Book Opinion
//                                                 </button>
//                                                 <button
//                                                     type="button"
//                                                     onClick={() =>
//                                                         handleWhatsApp(
//                                                             `Hello Veramed Health Solutions, I would like an opinion from ${doc.name} (${doc.hospital}) for ${activeSubTreatment.title}.`
//                                                         )
//                                                     }
//                                                     className="flex-1 sm:flex-none rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-[11px] font-bold text-slate-800 transition-colors"
//                                                 >
//                                                     WhatsApp
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </article>
//                         )}

//                         {/* E. Minimal Hairline Procedure FAQs */}
//                         {activeSubTreatment.faqs?.length > 0 && (
//                             <article className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
//                                 <div className="flex items-center gap-2 mb-1.5">
//                                     <span
//                                         aria-hidden="true"
//                                         className="h-[2px] w-5 rounded-full bg-[#C81018]"
//                                     />
//                                     <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C81018]">
//                                         Common Questions
//                                     </span>
//                                 </div>
//                                 <h2 className="font-serif text-xl font-bold text-slate-900 mb-3">
//                                     Patient FAQs
//                                 </h2>

//                                 <div className="divide-y divide-slate-200/80 border-t border-slate-200/80">
//                                     {activeSubTreatment.faqs.map((faq, idx) => {
//                                         const isOpen = openFaqIndex === idx;
//                                         return (
//                                             <div key={faq.question}>
//                                                 <button
//                                                     type="button"
//                                                     aria-expanded={isOpen}
//                                                     onClick={() =>
//                                                         setOpenFaqIndex(
//                                                             isOpen ? null : idx
//                                                         )
//                                                     }
//                                                     className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-[13.5px] font-bold text-slate-900"
//                                                 >
//                                                     <span>{faq.question}</span>
//                                                     <ChevronDown
//                                                         className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
//                                                             isOpen
//                                                                 ? "rotate-180 text-[#C81018]"
//                                                                 : ""
//                                                         }`}
//                                                     />
//                                                 </button>
//                                                 {isOpen && (
//                                                     <p className="pb-4 text-xs sm:text-[13px] leading-relaxed text-slate-600">
//                                                         {faq.answer}
//                                                     </p>
//                                                 )}
//                                             </div>
//                                         );
//                                     })}
//                                 </div>
//                             </article>
//                         )}

//                         {/* F. Sibling Sub-Treatments Under Same Parent */}
//                         {siblingSubTreatments.length > 0 && (
//                             <article className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
//                                 <div className="flex items-center justify-between gap-2 mb-3.5">
//                                     <div className="flex items-center gap-2">
//                                         <Layers className="w-4 h-4 text-[#C81018]" />
//                                         <h2 className="font-serif text-lg font-bold text-slate-900">
//                                             More Under {parentTreatment.title}
//                                         </h2>
//                                     </div>
//                                     <Link
//                                         to={`/treatments/${parentTreatment.slug}`}
//                                         className="text-xs font-bold text-[#128C7E] hover:underline"
//                                     >
//                                         View Parent →
//                                     </Link>
//                                 </div>

//                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
//                                     {siblingSubTreatments.map((sibling) => (
//                                         <Link
//                                             key={sibling._id}
//                                             to={`/treatments/${parentTreatment.slug}/${sibling.slug}`}
//                                             className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#FAFBFB] hover:border-[#C81018]/50 hover:bg-white p-3 transition-all"
//                                         >
//                                             <div className="min-w-0">
//                                                 <p className="text-[13px] font-bold text-slate-900 group-hover:text-[#C81018] truncate">
//                                                     {sibling.title}
//                                                 </p>
//                                                 {sibling.costRange && (
//                                                     <p className="mt-0.5 text-[11px] font-semibold text-[#128C7E]">
//                                                         {sibling.costRange}
//                                                     </p>
//                                                 )}
//                                             </div>
//                                             <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#C81018]" />
//                                         </Link>
//                                     ))}
//                                 </div>
//                             </article>
//                         )}
//                     </div>

//                     {/* RIGHT STICKY ESTIMATE & PARENT NAVIGATION SIDEBAR */}
//                     <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
//                         <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//                             <div className="bg-gradient-to-r from-[#C81018] to-[#9E0B12] px-5 py-3.5 text-white">
//                                 <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-rose-100">
//                                     Free Second Opinion
//                                 </span>
//                                 <h3 className="mt-0.5 font-serif text-lg font-bold leading-snug">
//                                     Compare Hospital Quotes
//                                 </h3>
//                             </div>

//                             <div className="p-5 space-y-4">
//                                 <p className="text-xs leading-relaxed text-slate-600">
//                                     Share your medical reports to receive
//                                     written treatment plans and transparent cost
//                                     estimates for{" "}
//                                     <strong className="text-slate-900">
//                                         {activeSubTreatment.title}
//                                     </strong>{" "}
//                                     from India’s top accredited hospitals.
//                                 </p>

//                                 <ul className="space-y-2 text-xs text-slate-700">
//                                     {[
//                                         "Written doctor opinion within 24 hours",
//                                         "Compare Medanta, Artemis, FMRI & Max",
//                                         "Zero facilitation fee — pay hospital directly",
//                                     ].map((item) => (
//                                         <li
//                                             key={item}
//                                             className="flex items-start gap-2"
//                                         >
//                                             <Check className="w-4 h-4 text-[#128C7E] shrink-0 mt-0.5" />
//                                             <span>{item}</span>
//                                         </li>
//                                     ))}
//                                 </ul>

//                                 <div className="space-y-2 pt-1">
//                                     <button
//                                         type="button"
//                                         onClick={() => setIsModalOpen(true)}
//                                         className="w-full min-h-[44px] rounded-xl bg-[#C81018] hover:bg-[#AE0D14] px-4 py-2.5 text-xs font-bold text-white flex items-center justify-center gap-2 shadow-xs active:scale-[0.98] transition-all"
//                                     >
//                                         <span>Request Cost Estimate</span>
//                                         <ArrowRight className="w-3.5 h-3.5" />
//                                     </button>

//                                     <button
//                                         type="button"
//                                         onClick={() => handleWhatsApp()}
//                                         className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#F7F9FA] hover:bg-emerald-50/50 px-4 py-2.5 text-xs font-bold text-slate-900 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
//                                     >
//                                         <MessageCircle className="w-4 h-4 text-[#128C7E]" />
//                                         <span>WhatsApp Care Desk</span>
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Back to Parent Department Card */}
//                         {parentTreatment.slug && (
//                             <Link
//                                 to={`/treatments/${parentTreatment.slug}`}
//                                 className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#C81018]/40 transition-colors"
//                             >
//                                 <div className="min-w-0">
//                                     <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
//                                         Parent Department
//                                     </span>
//                                     <span className="mt-0.5 block text-xs font-bold text-slate-900 truncate">
//                                         {parentTreatment.title}
//                                     </span>
//                                 </div>
//                                 <ArrowLeft className="w-4 h-4 shrink-0 text-[#C81018]" />
//                             </Link>
//                         )}
//                     </aside>
//                 </div>

//                 {/* ===================================================================
//                     4. STICKY MOBILE BOTTOM BAR
//                 ==================================================================== */}
//                 <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.08)]">
//                     <div className="grid grid-cols-2 gap-2.5">
//                         <button
//                             type="button"
//                             onClick={() => setIsModalOpen(true)}
//                             className="min-h-[42px] rounded-xl bg-[#C81018] px-3 py-2 text-xs font-bold text-white flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
//                         >
//                             <CalendarCheck className="w-4 h-4 shrink-0" />
//                             <span>Get Quote</span>
//                         </button>
//                         <button
//                             type="button"
//                             onClick={() => handleWhatsApp()}
//                             className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
//                         >
//                             <MessageCircle className="w-4 h-4 text-[#128C7E] shrink-0" />
//                             <span>WhatsApp</span>
//                         </button>
//                     </div>
//                 </div>
//             </main>

//             <DialogContent className="sm:max-w-[480px] max-w-[94vw] rounded-2xl p-0 border-none overflow-hidden">
//                 <ConsultationForm
//                     initialMessage={`Requesting hospital quote for ${activeSubTreatment.title}`}
//                     onSuccess={() => setIsModalOpen(false)}
//                 />
//             </DialogContent>
//         </Dialog>
//     );
// };

// export default SubTreatmentDetailPage;
