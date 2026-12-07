import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type TouchEvent,
} from "react";

import {
    ChevronLeft,
    ChevronRight,
    X,
} from "lucide-react";

export interface ReviewLightboxState {
    readonly images: readonly string[];
    readonly initialIndex: number;
    readonly caption?: string;
}

interface ReviewImageDialogProps {
    lightbox: ReviewLightboxState;
    onClose: () => void;
}

const SWIPE_THRESHOLD_PX = 36;

const ReviewImageDialog = ({
    lightbox,
    onClose,
}: ReviewImageDialogProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const touchStartXRef = useRef<number | null>(null);

    const { images, initialIndex, caption } = lightbox;
    const total = images.length;

    const [currentIndex, setCurrentIndex] = useState(() =>
        Math.min(Math.max(0, initialIndex), Math.max(0, total - 1))
    );

    useEffect(() => {
        setCurrentIndex(
            Math.min(Math.max(0, initialIndex), Math.max(0, total - 1))
        );
    }, [initialIndex, total]);

    const goToPrevious = useCallback(() => {
        if (total <= 1) return;
        setCurrentIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    const goToNext = useCallback(() => {
        if (total <= 1) return;
        setCurrentIndex((prev) => (prev + 1) % total);
    }, [total]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const previousActiveElement = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        dialog.showModal();
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                goToPrevious();
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                goToNext();
            }
        };

        dialog.addEventListener("keydown", handleKeyDown);

        return () => {
            dialog.removeEventListener("keydown", handleKeyDown);

            if (dialog.open) {
                dialog.close();
            }

            document.body.style.overflow = previousOverflow;

            if (
                previousActiveElement instanceof HTMLElement &&
                previousActiveElement.isConnected
            ) {
                previousActiveElement.focus();
            }
        };
    }, [goToNext, goToPrevious]);

    if (total === 0) return null;

    const currentUrl = images[currentIndex];
    const hasMultiple = total > 1;

    const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
        touchStartXRef.current = event.touches[0].clientX;
    };

    const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
        if (touchStartXRef.current === null) return;
        const deltaX = event.changedTouches[0].clientX - touchStartXRef.current;
        touchStartXRef.current = null;

        if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX) {
            if (deltaX < 0) {
                goToNext();
            } else {
                goToPrevious();
            }
        }
    };

    return (
        <dialog
            ref={dialogRef}
            aria-label="Patient review photo viewer"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
            className="fixed inset-0 m-auto max-h-none w-[calc(100%-1.5rem)] max-w-2xl overflow-visible border-0 bg-transparent p-0 outline-none backdrop:bg-slate-950/88 backdrop:backdrop-blur-xs"
        >
            <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative flex flex-col items-center"
            >
                {/* Top Header Bar: Counter & Close */}
                <div className="mb-2.5 flex w-full items-center justify-between gap-2 px-1 text-white">
                    <div className="min-w-0">
                        {hasMultiple && (
                            <span className="mr-2 inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold tabular-nums">
                                {currentIndex + 1} / {total}
                            </span>
                        )}
                        {caption && (
                            <span className="truncate text-xs font-medium text-slate-200">
                                {caption}
                            </span>
                        )}
                    </div>

                    <button
                        type="button"
                        autoFocus
                        aria-label="Close photo viewer"
                        onClick={onClose}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>

                {/* Main Enlarged Photo Frame */}
                <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-slate-950/70 ring-1 ring-white/15 shadow-2xl">
                    <img
                        key={currentUrl}
                        src={currentUrl}
                        alt={`Patient review photo ${currentIndex + 1} of ${total}`}
                        decoding="async"
                        className="max-h-[75dvh] w-auto max-w-full select-none object-contain"
                    />

                    {hasMultiple && (
                        <>
                            <button
                                type="button"
                                onClick={goToPrevious}
                                aria-label="Previous photo"
                                className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/65 text-white shadow-md transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <ChevronLeft size={19} aria-hidden="true" />
                            </button>

                            <button
                                type="button"
                                onClick={goToNext}
                                aria-label="Next photo"
                                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/65 text-white shadow-md transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <ChevronRight size={19} aria-hidden="true" />
                            </button>
                        </>
                    )}
                </div>

                {/* Thumbnail Strip when Multiple Photos Exist */}
                {hasMultiple && (
                    <div className="mt-3 flex items-center justify-center gap-2">
                        {images.map((thumbUrl, idx) => {
                            const isActive = idx === currentIndex;
                            return (
                                <button
                                    key={`${thumbUrl}-${idx}`}
                                    type="button"
                                    aria-label={`View photo ${idx + 1}`}
                                    aria-current={isActive ? "true" : undefined}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-12 w-16 overflow-hidden rounded-lg border-2 transition-all ${
                                        isActive
                                            ? "border-white ring-2 ring-[#128C7E]"
                                            : "border-white/25 opacity-65 hover:opacity-100"
                                    }`}
                                >
                                    <img
                                        src={thumbUrl}
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </dialog>
    );
};

export default ReviewImageDialog;
