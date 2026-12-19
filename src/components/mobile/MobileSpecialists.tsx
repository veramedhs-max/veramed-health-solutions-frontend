import { useState, useRef, useEffect } from "react";
import {
  HeartPulse,
  Brain,
  BrainCircuit,
  Ribbon,
  Stethoscope,
  Droplets,
  Droplet,
  Activity,
  Wind,
  Sparkles,
  FlaskConical,
  Baby,
  HeartHandshake,
  Bone,
  Heart,
  Scissors,
  ShieldPlus,
  WandSparkles,
  GitFork,
  Ear,
  Eye,
  ShieldCheck,
  ScanLine,
  Award,
  Building2,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CalendarCheck,
  MessageCircle,
  CheckCircle2,
  LayoutGrid,
  GalleryHorizontalEnd,
  Loader2,
  type LucideIcon,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import ConsultationForm from "@/components/ConsultationModal";
import doctorFallbackImg from "@/assets/html study/doctor.jpg";
import {
  useSpecialistStore,
  type DoctorItem,
} from "@/store/specialistStore";

const ICON_MAP: Record<string, LucideIcon> = {
  "heart-pulse": HeartPulse,
  ribbon: Ribbon,
  brain: Brain,
  "brain-circuit": BrainCircuit,
  droplets: Droplets,
  droplet: Droplet,
  activity: Activity,
  wind: Wind,
  sparkles: Sparkles,
  "flask-conical": FlaskConical,
  baby: Baby,
  "heart-handshake": HeartHandshake,
  bone: Bone,
  heart: Heart,
  scissors: Scissors,
  "shield-plus": ShieldPlus,
  "wand-sparkles": WandSparkles,
  stethoscope: Stethoscope,
  "git-fork": GitFork,
  ear: Ear,
  eye: Eye,
  "shield-check": ShieldCheck,
  "scan-line": ScanLine,
};

const INITIAL_SPECIALTIES_LIMIT = 4;

const hasValidValue = (value: unknown): value is string => {
  if (typeof value !== "string") return false;

  const normalizedValue = value.trim().toLowerCase();

  return (
    normalizedValue.length > 0 &&
    !["not verified", "n/a", "na", "unknown", "not available"].includes(
      normalizedValue
    )
  );
};

const MobileSpecialists = () => {
  const { specialties, isLoading, error, fetchSpecialists } =
    useSpecialistStore();

  const [activeTab, setActiveTab] = useState<string>("");
  const [showAllSpecialties, setShowAllSpecialties] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const doctorsSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetchSpecialists();
  }, [fetchSpecialists]);

  useEffect(() => {
    if (specialties.length > 0 && !specialties.some((s) => s.slug === activeTab)) {
      setActiveTab(specialties[0].slug);
    }
  }, [specialties, activeTab]);

  const currentCategory =
    specialties.find((item) => item.slug === activeTab) || specialties[0];

  const visibleSpecialties = showAllSpecialties
    ? specialties
    : specialties.slice(0, INITIAL_SPECIALTIES_LIMIT);

  const handleSpecialtyChange = (slug: string) => {
    setActiveTab(slug);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
    requestAnimationFrame(() => {
      doctorsSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const cardWidth = 300;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  const handleWhatsAppDoctor = (doc: DoctorItem) => {
    const phone = doc.whatsappNumber || "919953306560";

    const doctorDetails = [
      doc.designation,
      doc.hospital,
    ]
      .filter(hasValidValue)
      .join(", ");

    const text = encodeURIComponent(
      `Hello Veramed Health Solutions, I would like to request a medical opinion / appointment with ${doc.name}${doctorDetails ? ` (${doctorDetails})` : ""
      }.`
    );

    window.open(
      `https://wa.me/${phone}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <section
        id="specialists"
        aria-label="Top Medical Specialists"
        className="w-full bg-white py-8 px-3.5 border-t border-slate-200/80 text-slate-900 font-sans"
      >
        <div className="mb-5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 mb-2">
            <Award className="w-3.5 h-3.5 text-[#16324F]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#16324F]">
              Top Doctor's in India
            </span>
          </div>

          <h2 className="text-[22px] leading-[1.22] font-bold tracking-tight text-[#0F2942]">
            Find the best Specialist &{" "}
            <span className="text-blue-600">Doctors in India</span>
          </h2>

          <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
            Direct priority appointments and second opinions with 40+ internationally acclaimed doctors across India’s top JCI-accredited hospitals.
          </p>
        </div>

        {isLoading && specialties.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-500">
            <Loader2 className="w-6 h-6 animate-spin text-[#16324F] mb-2" />
            <p className="text-xs font-medium">Loading specialists...</p>
          </div>
        ) : error && specialties.length === 0 ? (
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-center">
            <p className="text-xs text-red-700 font-medium mb-2">{error}</p>
            <button
              type="button"
              onClick={() => fetchSpecialists(true)}
              className="px-3 py-1.5 rounded-lg bg-[#16324F] text-white text-xs font-semibold active:scale-95"
            >
              Retry
            </button>
          </div>
        ) : !currentCategory ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
            No specialists available right now.
          </div>
        ) : (
          <>
            <div
              role="tablist"
              aria-label="Medical Specialties"
              className="grid grid-cols-2 gap-2 mb-3"
            >
              {visibleSpecialties.map((spec) => {
                const IconComponent = ICON_MAP[spec.iconKey] || Stethoscope;
                const isActive = spec.slug === currentCategory.slug;
                return (
                  <button
                    key={spec.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSpecialtyChange(spec.slug)}
                    className={`flex items-center justify-between px-4 py-4 rounded-xl border-[2px] border-gray-400  text-left transition-all duration-200 active:scale-[0.98] ${isActive
                      ? "bg-[#128C7E] border-[#16324F] text-white shadow-sm"
                      : "bg-[#F8FAFC] border-red-400 text-black hover:bg-slate-100/70"
                      }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isActive
                          ? "bg-white/15 text-white"
                          : "bg-white border border-slate-200 text-[#16324F]"
                          }`}
                      >
                        <IconComponent className="w-4 h-4" strokeWidth={2} />
                      </div>
                      <div className="truncate">
                        <div className="text-md font-bold leading-tight truncate">
                          {spec.shortLabel}
                        </div>
                        <div
                          className={`text-[12px] font-medium leading-tight ${isActive ? "text-slate-300" : "text-slate-500"
                            }`}
                        >
                          {spec.doctors.length} Specialists
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {specialties.length > INITIAL_SPECIALTIES_LIMIT && (
              <div className="flex justify-center mb-3.5">
                <button
                  type="button"
                  onClick={() => setShowAllSpecialties((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-[11px] font-semibold text-[#16324F] transition-all active:scale-95"
                >
                  {showAllSpecialties ? (
                    <>
                      <span>Show Less</span>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <span>View All ({specialties.length})</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            )}

            <div
              ref={doctorsSectionRef}
              className="scroll-mt-20 flex items-center justify-between gap-2 px-3 py-2 mb-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
            >
              <p className="text-[11px] text-slate-600 leading-snug flex-1">
                {currentCategory.tagline}
              </p>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((prev) =>
                      prev === "carousel" ? "grid" : "carousel"
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[10px] font-semibold text-[#16324F] shadow-2xs active:scale-95"
                >
                  {viewMode === "carousel" ? (
                    <>
                      <LayoutGrid className="w-3 h-3 text-blue-600" />
                      <span>View All {currentCategory.doctors.length}</span>
                    </>
                  ) : (
                    <>
                      <GalleryHorizontalEnd className="w-3 h-3 text-blue-600" />
                      <span>Swipe View</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              ref={scrollContainerRef}
              className={
                viewMode === "carousel"
                  ? "flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar scroll-smooth"
                  : "grid grid-cols-1 gap-3.5"
              }
            >
              {currentCategory.doctors.map((doc, index) => {
                const hasExperience = hasValidValue(doc.experience);
                const hasQualification = hasValidValue(doc.qualification);
                const hasProcedures = hasValidValue(doc.procedures);
                const hasHospital = hasValidValue(doc.hospital);
                const hasCity = hasValidValue(doc.city);
                const hasDesignation = hasValidValue(doc.designation);

                const expertise = (doc.expertise ?? []).filter(hasValidValue);

                return (
                  <article
                    key={doc.id}
                    className={`flex flex-col justify-between rounded-2xl border-[2px] border-[#128C7E] shadow-[0px_3px_6px_rgba(0,0,0,0.16),0px_3px_6px_rgba(0,0,0,0.23)] bg-white overflow-hidden transition-all ${viewMode === "carousel"
                      ? "min-w-[84vw] max-w-[84vw] snap-center shrink-0"
                      : "w-full"
                      }`}
                  >
                    <div className="p-3.5">

                      {/* Doctor Image & Basic Information */}

                      <div className="flex gap-3 items-start">

                        {/* Doctor Image */}

                        <div className="relative w-20 h-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                          <img
                            src={doc.image || doctorFallbackImg}
                            alt={doc.name}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = doctorFallbackImg;
                            }}
                            className="w-full h-full object-cover object-top"
                          />

                          {/* Experience - show only when available */}

                          {hasExperience && (
                            <span className="absolute bottom-1 left-1 right-1 text-center py-0.5 rounded bg-[#16324F]/90 backdrop-blur-xs text-[9px] font-bold text-white">
                              {doc.experience}
                            </span>
                          )}
                        </div>

                        {/* Doctor Information */}

                        <div className="flex-1 min-w-0">

                          {/* Speciality & City */}

                          <div className="flex items-center justify-between gap-1 mb-0.5">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[9.5px] font-bold ${currentCategory.accentBg} ${currentCategory.accentText}`}
                            >
                              <CheckCircle2 className="w-2.5 h-2.5" />

                              #{index + 1} {currentCategory.shortLabel}
                            </span>

                            {hasCity && (
                              <span className="text-[10px] font-semibold text-slate-400">
                                {doc.city}
                              </span>
                            )}
                          </div>

                          {/* Doctor Name */}

                          <h3 className="text-[15px] font-bold text-[#0F2942] leading-snug truncate">
                            {doc.name}
                          </h3>

                          {/* Designation */}

                          {hasDesignation && (
                            <p className="text-[11px] font-semibold text-blue-700 leading-snug line-clamp-2 mt-0.5">
                              {doc.designation}
                            </p>
                          )}

                          {/* Qualification & Hospital */}

                          {(hasQualification || hasHospital) && (
                            <div className="mt-1.5 space-y-1">

                              {/* Qualification */}

                              {hasQualification && (
                                <div className="flex items-center gap-1.5 text-[10.5px] text-slate-600">
                                  <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />

                                  <span className="truncate">
                                    {doc.qualification}
                                  </span>
                                </div>
                              )}

                              {/* Hospital */}

                              {hasHospital && (
                                <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-slate-700">
                                  <Building2 className="w-3.5 h-3.5 text-[#16324F] shrink-0" />

                                  <span className="truncate">
                                    {doc.hospital}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Clinical Expertise & Procedures */}

                      {(expertise.length > 0 || hasProcedures) && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100">

                          {/* Expertise */}

                          {expertise.length > 0 && (
                            <div>
                              <h4 className="mb-1.5 text-[10px] font-semibold text-slate-500">
                                Clinical Expertise
                              </h4>

                              <div className="flex flex-wrap gap-1.5">
                                {expertise.map((skill) => (
                                  <span
                                    key={skill}
                                    className="px-2 py-1 rounded-md bg-slate-100 text-[10px] font-medium text-slate-700"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Procedures - show only when available */}

                          {hasProcedures && (
                            <div className="mt-2 flex items-center gap-1.5">
                              <Activity className="w-3.5 h-3.5 text-[#16324F]" />

                              <span className="text-[10px] font-bold text-[#16324F] bg-blue-50/80 border border-blue-200/60 px-2 py-0.5 rounded-md">
                                {doc.procedures}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}

                    <div className="grid grid-cols-2 gap-2 px-3.5 py-2.5 bg-[#F8FAFC] border-t border-slate-200/80">
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#16324F] hover:bg-[#1E4369] text-white text-[11px] font-semibold shadow-2xs active:scale-95 transition-all"
                      >
                        <CalendarCheck className="w-3.5 h-3.5 text-cyan-300" />

                        <span>Book Consult</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleWhatsAppDoctor(doc)}
                        className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-white border border-slate-300 text-[#16324F] hover:bg-slate-50 text-[11px] font-semibold active:scale-95 transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#128C7E]" />

                        <span>Free Opinion</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {viewMode === "carousel" && (
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="text-[11px] font-medium text-slate-500">
                  Showing{" "}
                  <strong className="text-[#16324F]">
                    {currentCategory.doctors.length}
                  </strong>{" "}
                  Senior {currentCategory.label}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous doctor"
                    onClick={() => handleScroll("left")}
                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-[#16324F] hover:bg-slate-50 active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next doctor"
                    onClick={() => handleScroll("right")}
                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-[#16324F] hover:bg-slate-50 active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      <DialogContent className="sm:max-w-[480px] max-w-[94vw] rounded-2xl p-0 border-none overflow-hidden">
        <ConsultationForm onSuccess={() => setIsModalOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default MobileSpecialists;
