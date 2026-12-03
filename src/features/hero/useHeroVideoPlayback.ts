
import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type KeyboardEvent,
} from "react";

type NavigatorWithConnection = Navigator & {
    connection?: {
        saveData?: boolean;
    };
};

export function useHeroVideoPlayback(delayMs: number) {
    const videoElRef = useRef<HTMLVideoElement | null>(null);

    const [isPlaying, setIsPlaying] = useState(false);

    const autoplayDueRef = useRef(false);
    const userPausedRef = useRef(false);
    const visibleRef = useRef(true);
    const skipAutoplayRef = useRef(false);

    // Prevent multiple simultaneous play() requests.
    const playRequestRef = useRef(false);

    const tryAutoplay = useCallback(() => {
        const video = videoElRef.current;

        if (!video || video.ended) return;

        if (
            !autoplayDueRef.current ||
            !visibleRef.current ||
            document.hidden ||
            userPausedRef.current ||
            skipAutoplayRef.current ||
            playRequestRef.current ||
            !video.paused
        ) {
            return;
        }

        playRequestRef.current = true;

        video.play()
            .catch((error: unknown) => {
                // Autoplay can be rejected by browser policies.
                if (
                    error instanceof DOMException &&
                    error.name === "NotAllowedError"
                ) {
                    return;
                }

                console.warn("Hero video playback failed:", error);
            })
            .finally(() => {
                playRequestRef.current = false;
            });
    }, []);

    // Delayed autoplay + motion and data-saving preferences.
    useEffect(() => {
        const motionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const prefersReducedMotion = motionQuery.matches;

        const saveDataEnabled =
            (navigator as NavigatorWithConnection).connection?.saveData ??
            false;

        skipAutoplayRef.current =
            prefersReducedMotion || saveDataEnabled;

        const timer = window.setTimeout(() => {
            autoplayDueRef.current = true;
            tryAutoplay();
        }, Math.max(0, delayMs));

        return () => {
            window.clearTimeout(timer);
        };
    }, [delayMs, tryAutoplay]);

    // Track whether the video is inside the viewport.
    useEffect(() => {
        const video = videoElRef.current;

        if (!video) return;

        if (!("IntersectionObserver" in window)) {
            visibleRef.current = true;
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry) return;

                visibleRef.current = entry.isIntersecting;

                if (entry.isIntersecting) {
                    tryAutoplay();
                } else {
                    video.pause();
                }
            },
            {
                threshold: 0.25,
            }
        );

        observer.observe(video);

        return () => {
            observer.disconnect();
        };
    }, [tryAutoplay]);

    // Pause when the browser tab is hidden.
    useEffect(() => {
        const handleVisibilityChange = () => {
            const video = videoElRef.current;

            if (document.hidden) {
                video?.pause();
                return;
            }

            tryAutoplay();
        };

        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        return () => {
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
        };
    }, [tryAutoplay]);

    // Listen for system motion preference changes.
    useEffect(() => {
        const motionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const handleMotionChange = (event: MediaQueryListEvent) => {
            const saveDataEnabled =
                (navigator as NavigatorWithConnection).connection?.saveData ??
                false;

            skipAutoplayRef.current =
                event.matches || saveDataEnabled;

            if (skipAutoplayRef.current) {
                videoElRef.current?.pause();
            } else {
                tryAutoplay();
            }
        };

        motionQuery.addEventListener("change", handleMotionChange);

        return () => {
            motionQuery.removeEventListener("change", handleMotionChange);
        };
    }, [tryAutoplay]);

    // Manual playback toggle.
    const togglePlayback = useCallback(() => {
        const video = videoElRef.current;

        if (!video) return;

        if (video.paused) {
            userPausedRef.current = false;
            autoplayDueRef.current = true;

            // Explicit user interaction can override autoplay restrictions.
            playRequestRef.current = true;

            video.play()
                .catch((error: unknown) => {
                    if (
                        error instanceof DOMException &&
                        error.name === "NotAllowedError"
                    ) {
                        return;
                    }

                    console.warn("Hero video playback failed:", error);
                })
                .finally(() => {
                    playRequestRef.current = false;
                });
        } else {
            userPausedRef.current = true;
            video.pause();
        }
    }, []);

    // Keyboard accessibility: Enter and Space.
    const handleKeyDown = useCallback(
        (e: KeyboardEvent<HTMLDivElement>) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                togglePlayback();
            }
        },
        [togglePlayback]
    );

    return {
        videoElRef,
        isPlaying,
        setIsPlaying,
        togglePlayback,
        handleKeyDown,
    };
}
