import {
    useEffect,
    useRef,
    useState,
} from "react";

import { VideoOff, X } from "lucide-react";

import type { VideoStory } from "../reviews.types";

interface ReviewVideoDialogProps {
    story: VideoStory;
    onClose: () => void;
}

const ReviewVideoDialog = ({
    story,
    onClose,
}: ReviewVideoDialogProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setHasError(false);
    }, [story.videoUrl]);

    useEffect(() => {
        const dialog = dialogRef.current;
        const video = videoRef.current;

        if (!dialog) return;

        const previousActiveElement = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        dialog.showModal();
        document.body.style.overflow = "hidden";

        return () => {
            video?.pause();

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
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-label={`${story.title} — Patient testimonial video`}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
            className="fixed inset-0 m-auto max-h-none w-[calc(100%-2rem)] max-w-lg overflow-visible rounded-2xl border-0 bg-slate-950 p-0 outline-none shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-xs"
        >
            <div className="relative w-full overflow-visible rounded-2xl">
                {/* Close Button */}
                <button
                    type="button"
                    autoFocus
                    aria-label="Close video"
                    onClick={onClose}
                    className="absolute -right-2 -top-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-900 shadow-md transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                >
                    <X size={18} aria-hidden="true" />
                </button>

                {/* Patient Video or Fallback */}
                {hasError || !story.videoUrl ? (
                    <div
                        role="status"
                        className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-t-2xl bg-gradient-to-br from-[#0F2942] to-[#163B5C] px-4 text-center text-white"
                    >
                        <VideoOff size={28} aria-hidden="true" className="opacity-75" />
                        <p className="text-xs font-semibold">
                            Video temporarily unavailable
                        </p>
                    </div>
                ) : (
                    <video
                        key={story.videoUrl}
                        ref={videoRef}
                        src={story.videoUrl}
                        poster={story.posterUrl}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        onError={() => setHasError(true)}
                        aria-label={`${story.title} video`}
                        className="aspect-video w-full rounded-t-2xl bg-black"
                    />
                )}

                {/* Story Caption Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-2xl border-t border-white/10 bg-[#0F2942] px-4 py-2.5 text-white">
                    <p className="truncate text-[12.5px] font-bold">
                        {story.title}
                    </p>
                    <span className="text-[11px] font-medium text-cyan-200">
                        {story.country} • {story.hospital}
                    </span>
                </div>
            </div>
        </dialog>
    );
};

export default ReviewVideoDialog;
