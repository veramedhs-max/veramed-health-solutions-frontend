import { useEffect, useRef, useState } from "react";
import {
    Building2,
    ChevronLeft,
    ChevronRight,
    Globe2,
    MessageCircle,
    Play,
    Video,
    X,
} from "lucide-react";
import fallbackPosterImg from "@/assets/hero-mobile.png";

interface PatientStoryVideo {
    id: string;
    patientName: string;
    country: string;
    treatment: string;
    hospital: string;
    duration: string;
    quote: string;
    poster: string;
    videoUrl: string;
}

const PATIENT_VIDEO_STORIES: PatientStoryVideo[] = [
    {
        id: "story-1",
        patientName: "Mr. Alisher Karimov",
        country: "Uzbekistan",
        treatment: "Cardiac Bypass Surgery",
        hospital: "Medanta – The Medicity",
        duration: "1:28",
        quote: "From medical visa to surgery, Veramed took care of our whole family.",
        poster:
            "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=85",
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    },
    {
        id: "story-2",
        patientName: "Mrs. Amina Odhiambo",
        country: "Kenya",
        treatment: "IVF & Fertility Care",
        hospital: "Fortis Memorial Research Institute",
        duration: "1:45",
        quote: "Warm doctors, zero waiting, and transparent guidance every step.",
        poster:
            "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=85",
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    },
    {
        id: "story-3",
        patientName: "Mr. Tariq Al-Mansoor",
        country: "UAE",
        treatment: "Robotic Spine Surgery",
        hospital: "Indraprastha Apollo Hospital",
        duration: "1:12",
        quote: "Walking pain-free within 48 hours of minimally invasive surgery.",
        poster:
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=85",
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    },
    {
        id: "story-4",
        patientName: "Ms. Elena Smirnova",
        country: "Kazakhstan",
        treatment: "Precision Oncology",
        hospital: "Max Institute of Cancer Care",
        duration: "2:04",
        quote: "Dedicated Russian translator and world-class oncology faculty.",
        poster:
            "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=85",
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
    },
    {
        id: "story-5",
        patientName: "Mr. Hassan Al-Jubouri",
        country: "Iraq",
        treatment: "Kidney Transplant",
        hospital: "Artemis Hospital, Gurugram",
        duration: "1:36",
        quote: "Compassionate care desk available 24/7 throughout our stay.",
        poster:
            "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=85",
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    },
];

// ============================================================================
// COMPONENT
// ============================================================================

const MobilePatientStories = () => {
    const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const activeStory =
        activeVideoIndex !== null ? PATIENT_VIDEO_STORIES[activeVideoIndex] : null;

    // Lock background scroll and allow Escape key to close the fullscreen player
    useEffect(() => {
        if (activeVideoIndex === null) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setActiveVideoIndex(null);
            } else if (e.key === "ArrowRight") {
                setActiveVideoIndex((prev) =>
                    prev === null ? null : (prev + 1) % PATIENT_VIDEO_STORIES.length
                );
            } else if (e.key === "ArrowLeft") {
                setActiveVideoIndex((prev) =>
                    prev === null
                        ? null
                        : (prev - 1 + PATIENT_VIDEO_STORIES.length) %
                        PATIENT_VIDEO_STORIES.length
                );
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [activeVideoIndex]);

    // Ensure the newly opened fullscreen video starts playing immediately
    useEffect(() => {
        if (activeStory && videoRef.current) {
            videoRef.current.currentTime = 0;
            videoRef.current.play().catch(() => {
                /* Fallback: user can tap native controls if autoplay with audio is restricted */
            });
        }
    }, [activeStory]);

    const handleStepVideo = (direction: "prev" | "next") => {
        if (activeVideoIndex === null) return;
        const total = PATIENT_VIDEO_STORIES.length;
        setActiveVideoIndex(
            direction === "next"
                ? (activeVideoIndex + 1) % total
                : (activeVideoIndex - 1 + total) % total
        );
    };

    const handleWhatsAppInquiry = (story: PatientStoryVideo) => {
        const text = encodeURIComponent(
            `Hello Veramed Health Solutions, I just watched ${story.patientName}'s ${story.treatment} story and would like a free medical consultation.`
        );
        window.open(
            `https://wa.me/919953306560?text=${text}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    return (
        <>
            <section
                id="patient-stories"
                aria-label="Patient Video Stories"
                className="w-full bg-[#F4F7FA] py-7 border-t border-slate-200/80 font-sans select-none overflow-hidden"
            >
                {/* ===================================================================
            1. EDITORIAL SECTION HEADER
        ==================================================================== */}
                <div className="px-3.5 mb-4 flex items-end justify-between gap-2">
                    <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 shadow-sm mb-1.5">
                            <Video className="w-3 h-3 text-[#C81018]" />
                            <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#0F2942]">
                                Video Testimonials
                            </span>
                        </div>

                        <h2 className="font-serif text-[21px] leading-[1.2] font-bold tracking-tight text-[#0F2942]">
                            Hear From Our{" "}
                            <span className="text-[#C81018]">Global Patients</span>
                        </h2>

                        <p className="mt-1 text-[11.5px] text-slate-600 leading-snug">
                            Tap any video card to watch their full treatment story in full
                            screen.
                        </p>
                    </div>

                    <span className="text-[10.5px] font-bold text-[#0F2942] bg-white border border-slate-200 px-2.5 py-1 rounded-full shadow-sm shrink-0">
                        {PATIENT_VIDEO_STORIES.length} Videos
                    </span>
                </div>

                {/* ===================================================================
            2. HORIZONTAL PORTRAIT VIDEO STORY CARDS
        ==================================================================== */}
                <div className="flex gap-2.5 overflow-x-auto px-3.5 pb-1 snap-x snap-mandatory no-scrollbar scroll-smooth">
                    {PATIENT_VIDEO_STORIES.map((story, idx) => (
                        <button
                            key={story.id}
                            type="button"
                            onClick={() => setActiveVideoIndex(idx)}
                            aria-label={`Watch ${story.patientName}'s ${story.treatment} story`}
                            className="group relative w-[43vw] max-w-[168px] aspect-[3/4] shrink-0 snap-start rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-[0_10px_22px_-8px_rgba(15,41,66,0.24)] text-left active:scale-[0.98] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81018]"
                        >
                            {/* Poster Image */}
                            <img
                                src={story.poster}
                                alt={`${story.patientName} — ${story.treatment}`}
                                loading="lazy"
                                onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).src = fallbackPosterImg;
                                }}
                                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                            />

                            {/* Top & Bottom Scrims */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/55 to-transparent"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#081524] via-[#081524]/75 to-transparent"
                            />

                            {/* Top Country & Duration Pills */}
                            <div className="relative z-10 p-2 flex items-center justify-between gap-1">
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white/95 text-[#0F2942] text-[9px] font-bold shadow-sm truncate">
                                    <Globe2 className="w-2.5 h-2.5 text-[#C81018] shrink-0" />
                                    <span className="truncate">{story.country}</span>
                                </span>

                                <span className="px-1.5 py-0.5 rounded-full bg-black/55 backdrop-blur-sm border border-white/20 text-[9px] font-semibold text-white tabular-nums shrink-0">
                                    {story.duration}
                                </span>
                            </div>

                            {/* Centered Play Button */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                            >
                                <span className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border-2 border-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#C81018] transition-all duration-200">
                                    <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                                </span>
                            </div>

                            {/* Bottom Story Details */}
                            <div className="absolute inset-x-0 bottom-0 z-10 p-2.5 text-white">
                                <span className="inline-block px-1.5 py-0.5 mb-1 rounded bg-[#C81018]/90 text-[8.5px] font-bold tracking-wide text-white truncate max-w-full">
                                    {story.treatment}
                                </span>
                                <h3 className="text-xs font-bold leading-tight truncate">
                                    {story.patientName}
                                </h3>
                                <p className="mt-0.5 inline-flex items-center gap-1 text-[9.5px] text-white/80 truncate max-w-full">
                                    <Building2 className="w-3 h-3 text-white/75 shrink-0" />
                                    <span className="truncate">{story.hospital}</span>
                                </p>
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {/* ===================================================================
          3. FULL-SCREEN VIDEO PLAYER OVERLAY
      ==================================================================== */}
            {activeStory && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${activeStory.patientName} video story`}
                    className="fixed inset-0 z-[100] bg-black flex flex-col justify-between text-white select-none"
                >
                    {/* Top Bar */}
                    <div className="relative z-20 flex items-center justify-between gap-2 px-3.5 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3 bg-gradient-to-b from-black/85 via-black/45 to-transparent">
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10.5px] font-bold text-white shrink-0">
                                <Globe2 className="w-3 h-3 text-[#FF6B63]" />
                                {activeStory.country}
                            </span>
                            <span className="text-[11px] font-semibold text-white/80 tabular-nums">
                                {activeVideoIndex! + 1} / {PATIENT_VIDEO_STORIES.length}
                            </span>
                        </div>

                        <button
                            type="button"
                            aria-label="Close full-screen video"
                            onClick={() => setActiveVideoIndex(null)}
                            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 flex items-center justify-center text-white active:scale-90 transition-all shrink-0"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Center Video Viewport */}
                    <div className="relative flex-1 min-h-0 flex items-center justify-center px-2">
                        <video
                            ref={videoRef}
                            key={activeStory.id}
                            src={activeStory.videoUrl}
                            poster={activeStory.poster}
                            controls
                            autoPlay
                            playsInline
                            className="w-full h-full max-h-full object-contain rounded-xl"
                        />

                        {/* Previous / Next Floating Side Buttons */}
                        <button
                            type="button"
                            aria-label="Previous patient story"
                            onClick={() => handleStepVideo("prev")}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 border border-white/25 flex items-center justify-center text-white active:scale-90 transition-all"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <button
                            type="button"
                            aria-label="Next patient story"
                            onClick={() => handleStepVideo("next")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 border border-white/25 flex items-center justify-center text-white active:scale-90 transition-all"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Bottom Patient Story Info & Quick Action */}
                    <div className="relative z-20 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-black/95 via-black/80 to-transparent">
                        <div className="flex items-end justify-between gap-3">
                            <div className="min-w-0 flex-1">
                                <span className="inline-block px-2 py-0.5 mb-1 rounded bg-[#C81018] text-[9.5px] font-bold text-white">
                                    {activeStory.treatment}
                                </span>
                                <h3 className="text-base font-bold text-white leading-tight truncate">
                                    {activeStory.patientName}
                                </h3>
                                <p className="text-[11px] text-white/75 truncate mt-0.5">
                                    {activeStory.hospital}
                                </p>
                                <p className="text-xs italic text-white/90 line-clamp-2 mt-1">
                                    “{activeStory.quote}”
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => handleWhatsAppInquiry(activeStory)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#C81018] hover:bg-[#B00A11] text-white text-xs font-bold shadow-md active:scale-95 transition-all shrink-0"
                            >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>Inquire</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default MobilePatientStories;
