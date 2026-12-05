
import {
    memo,
    useCallback,
    useState,
    type SyntheticEvent,
} from 'react';

import { Play, Video } from 'lucide-react';

import {
    DEFAULT_VIDEO_DURATION_LABEL,
    HERO_VIDEO_ASPECT,
    HERO_POSTER_URL,
    HERO_VIDEO_START_DELAY_MS,
    HERO_VIDEO_URL,
} from '@/features/hero/hero.constants';

import type {
    HeroSectionMobProps,
} from '@/features/hero/hero.types';

import {
    formatDuration,
} from '@/features/hero/hero.utils';

import {
    useHeroVideoPlayback,
} from '@/features/hero/useHeroVideoPlayback';

type HeroVideoProps = Pick<HeroSectionMobProps, 'videoRef'>;

const HeroVideo = memo(function HeroVideo({
    videoRef,
}: HeroVideoProps) {

    const [videoDurationLabel, setVideoDurationLabel] =
        useState(DEFAULT_VIDEO_DURATION_LABEL);

    const [hasVideoError, setHasVideoError] =
        useState(false);

    const {
        videoElRef,
        isPlaying,
        setIsPlaying,
        togglePlayback,
        handleKeyDown,
    } = useHeroVideoPlayback(HERO_VIDEO_START_DELAY_MS);

    const canPlayVideo =
        Boolean(HERO_VIDEO_URL) && !hasVideoError;

    const handleVideoMetadata = useCallback(
        (e: SyntheticEvent<HTMLVideoElement>) => {
            const { duration } = e.currentTarget;

            if (Number.isFinite(duration) && duration > 0) {
                setVideoDurationLabel(
                    formatDuration(duration)
                );
            }
        },
        []
    );

    const handleVideoError = useCallback(() => {
        videoElRef.current?.pause();

        setHasVideoError(true);
        setIsPlaying(false);
    }, [videoElRef, setIsPlaying]);

    return (
        <div className="w-full px-3.5 pt-2 shrink-0">

            <div
                ref={videoRef}
                role={canPlayVideo ? 'button' : undefined}
                tabIndex={canPlayVideo ? 0 : undefined}
                aria-label={
                    canPlayVideo
                        ? isPlaying
                            ? 'Pause patient story video'
                            : 'Play patient story video'
                        : undefined
                }
                onClick={
                    canPlayVideo ? togglePlayback : undefined
                }
                onKeyDown={
                    canPlayVideo ? handleKeyDown : undefined
                }
                style={{ aspectRatio: HERO_VIDEO_ASPECT }}
                className={`relative w-full overflow-hidden rounded-[12px] bg-slate-950 shadow-[0_14px_30px_-10px_rgba(15,41,66,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2 ${canPlayVideo ? 'cursor-pointer' : ''
                    }`}
            >

                {/* Video Element */}
                {canPlayVideo && (
                    <video
                        ref={videoElRef}
                        src={HERO_VIDEO_URL}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onLoadedMetadata={handleVideoMetadata}
                        onError={handleVideoError}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster={HERO_POSTER_URL}
                        aria-hidden="true"
                        tabIndex={-1}
                        className="absolute inset-0 w-full h-full object-cover object-center border rounded-[px]"
                    />
                )}

                {/* Video Error Fallback */}
                {!canPlayVideo && (
                    <div
                        role="status"
                        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F2942] to-[#1E3A5F] text-white"
                    >
                        <Video
                            aria-hidden="true"
                            className="w-8 h-8 opacity-70"
                        />

                        <p className="text-xs font-medium">
                            Video temporarily unavailable
                        </p>
                    </div>
                )}

                {/* Bottom Scrim */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 z-10 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                />

                {/* Centered Play Button */}
                {canPlayVideo && (
                    <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 z-[15] flex items-center justify-center transition-opacity duration-300 motion-reduce:transition-none ${isPlaying ? 'opacity-0' : 'opacity-100'
                            }`}
                    >
                        <span className="w-14 h-14 rounded-full bg-black/45 border-[2.5px] border-white flex items-center justify-center shadow-lg">
                            <Play className="w-6 h-6 fill-white text-white ml-0.5" />
                        </span>
                    </div>
                )}

                {/* Bottom Video Caption Bar */}
                <div className="relative z-20 flex items-end justify-between h-full px-5 py-3 pointer-events-none text-white">

                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide drop-shadow">

                        <Video
                            aria-hidden="true"
                            className="w-3.5 h-3.5 text-white shrink-0"
                        />

                        <span>
                            Patient Stories | Real Experiences
                        </span>

                    </span>

                    {canPlayVideo && (
                        <span className="text-[11px] font-semibold tabular-nums drop-shadow">
                            {videoDurationLabel}
                        </span>
                    )}

                </div>

            </div>

        </div>
    );
});

export default HeroVideo;
