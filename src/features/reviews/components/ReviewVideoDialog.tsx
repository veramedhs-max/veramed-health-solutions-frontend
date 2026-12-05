import {
    useEffect,
    useRef,
} from "react";

import { X } from "lucide-react";

import {
    REVIEW_ASSETS,
} from "../review.constants";

interface ReviewVideoDialogProps {
    onClose: () => void;
}

const ReviewVideoDialog = ({
    onClose,
}: ReviewVideoDialogProps) => {

    const dialogRef =
        useRef<HTMLDialogElement>(null);

    const videoRef =
        useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        const video = videoRef.current;

        if (!dialog) return;

        // Preserve previously focused element
        const previousActiveElement =
            document.activeElement;

        // Preserve existing scroll behaviour
        const previousOverflow =
            document.body.style.overflow;

        // Open native modal
        dialog.showModal();

        // Prevent background scrolling
        document.body.style.overflow = "hidden";

        // Cleanup on unmount
        return () => {
            video?.pause();

            if (dialog.open) {
                dialog.close();
            }

            // Restore scrolling
            document.body.style.overflow =
                previousOverflow;

            // Restore keyboard focus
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
            aria-label="Patient testimonial video"

            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}

            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}

            className="fixed inset-0 m-auto
        max-h-none w-[calc(100%-2rem)]
        max-w-lg overflow-visible
        rounded-2xl border-0 bg-black p-0
        outline-none
        backdrop:bg-black/80
        backdrop:backdrop-blur-sm"
        >

            {/* Video Container */}
            <div className="relative w-full rounded-2xl">

                {/* Close Button */}
                <button
                    type="button"
                    autoFocus
                    aria-label="Close video"
                    onClick={onClose}
                    className="absolute -right-2 -top-10
            flex h-8 w-8 items-center justify-center
            rounded-full bg-white text-black
            transition-colors hover:bg-gray-200
            focus-visible:ring-2
            focus-visible:ring-white
            focus-visible:ring-offset-2"
                >
                    <X
                        size={19}
                        aria-hidden="true"
                    />
                </button>

                {/* Patient Video */}
                <video
                    ref={videoRef}
                    src={REVIEW_ASSETS.PATIENT_VIDEO}
                    poster={REVIEW_ASSETS.PATIENT_THUMBNAIL}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    aria-label="Patient testimonial video"
                    className="aspect-video w-full
            rounded-2xl bg-black"
                />

            </div>
        </dialog>
    );
};

export default ReviewVideoDialog;