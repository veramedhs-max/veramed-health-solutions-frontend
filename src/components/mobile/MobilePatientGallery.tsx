import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    BadgeCheck,
    Building2,
    ChevronLeft,
    ChevronRight,
    Globe2,
    HeartHandshake,
    Star,
} from "lucide-react";
import fallbackPatientImg from "@/assets/hero-mobile.png";
import {
    PATIENT_SLIDES,
} from "@/features/patient-gallery/data/patient-gallery.data";
import {
    AUTO_SLIDE_INTERVAL_MS,
    AUTO_SLIDE_RESUME_DELAY_MS,
    SWIPE_THRESHOLD_PX,
    GALLERY_IMAGE_WIDTH,
    GALLERY_IMAGE_HEIGHT,
    THUMBNAIL_IMAGE_WIDTH,
    THUMBNAIL_IMAGE_HEIGHT,
    MAX_VISIBLE_THUMBNAILS
} from "@/features/patient-gallery/patient-gallery.constants";

import {
    getOptimizedCloudinaryImage,
} from '@/lib/cloudinary/image';

import {
    getVisibleSlideIndices,
    getVisibleThumbnailIndices,
} from '@/features/patient-gallery/patient-gallery.utils';

const MobilePatientGallery = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const touchStartXRef = useRef<number | null>(null);
    const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const thumbTrackRef = useRef<HTMLDivElement | null>(null);
    const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

    useEffect(() => {
        const track = thumbTrackRef.current;
        const activeThumb = thumbRefs.current[activeIndex];

        if (!track || !activeThumb) return;

        const targetLeft =
            activeThumb.offsetLeft -
            (track.clientWidth - activeThumb.clientWidth) / 2;

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        track.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: prefersReducedMotion ? 'instant' : 'smooth',
        });
    }, [activeIndex]);

    const goToSlide = (index: number) => {
        const total = PATIENT_SLIDES.length;
        setActiveIndex(((index % total) + total) % total);
    };

    const pauseBriefly = () => {
        setIsPaused(true);
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = setTimeout(() => {
            setIsPaused(false);
        }, AUTO_SLIDE_RESUME_DELAY_MS);
    };

    useEffect(() => {
        if (isPaused || PATIENT_SLIDES.length <= 1) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % PATIENT_SLIDES.length);
        }, AUTO_SLIDE_INTERVAL_MS);

        return () => clearInterval(timer);
    }, [isPaused]);

    useEffect(() => {
        return () => {
            if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        };
    }, []);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartXRef.current = e.touches[0].clientX;
        setIsPaused(true);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartXRef.current !== null) {
            const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
            if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX) {
                if (deltaX < 0) {
                    goToSlide(activeIndex + 1);
                } else {
                    goToSlide(activeIndex - 1);
                }
            }
        }
        touchStartXRef.current = null;
        pauseBriefly();
    };

    const current = PATIENT_SLIDES[activeIndex];
    const visibleSlideIndices = getVisibleSlideIndices(
        activeIndex,
        PATIENT_SLIDES.length
    );
    const visibleThumbnailIndices = getVisibleThumbnailIndices(
        activeIndex,
        PATIENT_SLIDES.length,
        MAX_VISIBLE_THUMBNAILS
    );

    return (
        <section
            id="patient-gallery"
            aria-label="International Patient Gallery"
            className="w-full bg-[#F8FAFC] py-7 px-3.5 border-t border-slate-200/80 font-sans select-none"
        >
            <div className="flex items-end justify-between gap-2 mb-3.5">
                <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 shadow-2xs mb-1.5">
                        <HeartHandshake className="w-3 h-3 text-[#E00F15]" />
                        <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#16324F]">
                            Global Patient Moments
                        </span>
                    </div>

                    <h2 className="text-[20px] leading-[1.2] font-bold tracking-tight text-[#0F2942]">
                        Smiles Across{" "}
                        <span className="text-blue-600">15+ Countries</span>
                    </h2>
                </div>

                <Link
                    to="/patients-gallery"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[#16324F] text-[11px] font-bold shadow-2xs active:scale-95 transition-all shrink-0"
                >
                    <span>View All</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-600" />
                </Link>
            </div>

            <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative w-full aspect-[4/5] max-h-[450px] rounded-[24px] overflow-hidden border-2 border-[#128C7E] bg-slate-900 shadow-[0_16px_38px_-12px_rgba(15,41,66,0.3)]"
            >
                {visibleSlideIndices.map((idx) => {
                    const slide = PATIENT_SLIDES[idx];
                    const isActive = idx === activeIndex;

                    return (
                        <img
                            key={slide.id}
                            src={getOptimizedCloudinaryImage(slide.image, {
                                width: GALLERY_IMAGE_WIDTH,
                                height: GALLERY_IMAGE_HEIGHT,
                                crop: 'fill',
                                gravity: 'center',
                                quality: 'auto:good',
                            })}
                            alt={
                                isActive
                                    ? `${slide.patientName} from ${slide.country}`
                                    : ''
                            }
                            aria-hidden={!isActive}
                            loading="lazy"
                            decoding="async"
                            fetchPriority={isActive ? 'auto' : 'low'}
                            onError={(e) => {
                                if (e.currentTarget.src !== fallbackPatientImg) {
                                    e.currentTarget.src = fallbackPatientImg;
                                }
                            }}
                            className={`absolute inset-0 w-full h-full object-cover object-center transition-[opacity,transform,scale] duration-700 ease-out motion-reduce:transition-none ${isActive
                                ? 'opacity-100 scale-100 z-[1]'
                                : 'opacity-0 scale-105 z-0 pointer-events-none'
                                }`}
                        />
                    );
                })}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 z-[2] bg-gradient-to-b from-slate-950/55 via-slate-950/15 to-transparent"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] z-[2] bg-gradient-to-t from-[#081524] via-[#081524]/70 to-transparent"
                />
                <div className="relative z-10 p-3 space-y-2">
                    <div className="flex w-full items-center gap-1.5">
                        {PATIENT_SLIDES.map((item, idx) => {
                            const isActive = idx === activeIndex;
                            const isPast = idx < activeIndex;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-label={`Go to ${item.patientName}`}
                                    onClick={() => {
                                        pauseBriefly();
                                        goToSlide(idx);
                                    }}
                                    className="flex-1 min-w-0 py-0.5"
                                >
                                    <span
                                        className={`block h-1 rounded-full transition-all duration-300 ${isActive
                                            ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                                            : isPast
                                                ? "bg-white/60"
                                                : "bg-white/25"
                                            }`}
                                    />
                                </button>
                            );
                        })}
                    </div>

                    {/* Country Pill & Verified Care Badge */}
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold">
                            <Globe2 className="w-3 h-3 text-cyan-300" />
                            {current.country}
                        </span>

                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold">
                            <BadgeCheck className="w-3 h-3 text-emerald-400" />
                            Verified
                        </span>
                    </div>
                </div>

                {/* Bottom Details Overlay (sits cleanly on #081524 gradient — no blur box) */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 flex items-end justify-between gap-3 text-white">
                    <div className="min-w-0 flex-1">
                        <h3 className="text-[18px] font-bold text-white leading-tight truncate drop-shadow-xs">
                            {current.patientName}
                        </h3>
                        <p className="text-[11.5px] font-medium text-cyan-200 leading-snug line-clamp-1 mt-0.5">
                            {current.treatment}
                        </p>
                        <p className="inline-flex items-center gap-1 text-[10.5px] text-white/85 truncate max-w-full mt-1.5">
                            <Building2 className="w-3 h-3 text-cyan-300 shrink-0" />
                            <span className="truncate">{current.hospital}</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            aria-label="Previous patient photo"
                            onClick={() => {
                                pauseBriefly();
                                goToSlide(activeIndex - 1);
                            }}
                            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center text-white active:scale-90 transition-all"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            aria-label="Next patient photo"
                            onClick={() => {
                                pauseBriefly();
                                goToSlide(activeIndex + 1);
                            }}
                            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center text-white active:scale-90 transition-all"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-2.5 px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-start justify-between gap-2.5">
                <p className="text-[11.5px] text-slate-700 italic leading-snug line-clamp-2 min-h-[32px] flex-1">
                    “{current.caption}”
                </p>
                <div className="flex items-center gap-0.5 text-amber-400 shrink-0 mt-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-amber-400" />
                    ))}
                </div>
            </div>


            {/* Patient Thumbnail Navigation */}
            <div
                ref={thumbTrackRef}
                role="group"
                aria-label="Select patient photo"
                className="relative mt-3.5 flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1 px-1"
            >
                {visibleThumbnailIndices.map((idx) => {
                    const item = PATIENT_SLIDES[idx];
                    const isActive = idx === activeIndex;

                    return (
                        <button
                            key={item.id}
                            ref={(el) => {
                                thumbRefs.current[idx] = el;
                            }}
                            type="button"
                            aria-current={isActive ? 'true' : undefined}
                            aria-label={`View ${item.patientName}`}
                            onClick={() => {
                                pauseBriefly();
                                goToSlide(idx);
                            }}
                            className={`relative size-11 shrink-0 rounded-full overflow-hidden border-2 transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${isActive
                                ? 'border-[#16324F] ring-2 ring-blue-500/30 shadow-sm'
                                : 'border-slate-300'
                                }`}
                        >
                            <img
                                src={getOptimizedCloudinaryImage(item.image, {
                                    width: THUMBNAIL_IMAGE_WIDTH,
                                    height: THUMBNAIL_IMAGE_HEIGHT,
                                    crop: 'fill',
                                    gravity: 'center',
                                    quality: 'auto:eco',
                                })}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                width={THUMBNAIL_IMAGE_WIDTH}
                                height={THUMBNAIL_IMAGE_HEIGHT}
                                onError={(e) => {
                                    const img = e.currentTarget;

                                    if (
                                        img.src !==
                                        new URL(
                                            fallbackPatientImg,
                                            document.baseURI
                                        ).href
                                    ) {
                                        img.src = fallbackPatientImg;
                                    }
                                }}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    );
                })}
            </div>

        </section>
    );
};

export default MobilePatientGallery;
