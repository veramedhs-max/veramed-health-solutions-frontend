import { getCloudinaryMediaUrls } from "@/lib/cloudinary/media";

import { REVIEW_ASSETS } from "./review.constants";

import type {
    VideoStory,
    VideoStoryInput,
} from "./reviews.types";

/**
 * Converts a raw Cloudinary (or local) video URL into an optimized
 * `f_auto,q_auto` streaming URL and automatic `.webp` poster thumbnail.
 * Reusable later in Phase B when video stories come from an Admin API.
 */
export function resolveVideoStory(story: VideoStoryInput): VideoStory {
    const { videoUrl, posterUrl } = getCloudinaryMediaUrls(story.rawVideoUrl);

    return {
        ...story,
        videoUrl: videoUrl ?? story.rawVideoUrl,
        posterUrl: story.customPosterUrl ?? posterUrl,
    };
}

const DEFAULT_CLOUDINARY_REVIEW_VIDEO =
    import.meta.env.VITE_REVIEW_VIDEO_URL ||
    import.meta.env.VITE_CLOUDINARY_VIDEO_URL ||
    REVIEW_ASSETS.PATIENT_VIDEO;

/**
 * Curated patient video testimonials.
 *
 * To add a new video story:
 * 1. Upload the patient MP4/MOV to Cloudinary.
 * 2. Paste its Secure URL in `rawVideoUrl` below.
 *    (`customPosterUrl` is optional — Cloudinary auto-generates a `.webp`
 *    thumbnail from frame 0 when omitted.)
 */
const RAW_VIDEO_STORIES: readonly VideoStoryInput[] = [
    {
        id: "video-story-knee-uzbekistan",
        title: "Successful Knee Replacement",
        specialtyBadge: "Orthopedic Care",
        quote:
            "Excellent coordination by Veramed. My surgery at Medanta was very smooth. From airport pickup to post-surgery recovery, the team supported me at every step.",
        country: "Uzbekistan",
        flag: "🇺🇿",
        treatment: "Knee Replacement",
        hospital: "Medanta – The Medicity",
        rating: 5,
        rawVideoUrl: DEFAULT_CLOUDINARY_REVIEW_VIDEO,
        customPosterUrl: REVIEW_ASSETS.PATIENT_THUMBNAIL,
    },
    {
        id: "video-story-cardiac-kenya",
        title: "Minimally Invasive Cardiac Care",
        specialtyBadge: "Cardiac Care",
        quote:
            "From medical visa assistance to surgery at Fortis Escorts, Veramed guided our family with complete transparency and compassionate support.",
        country: "Kenya",
        flag: "🇰🇪",
        treatment: "Heart Valve Repair",
        hospital: "Fortis Escorts Heart Institute",
        rating: 5,
        rawVideoUrl: DEFAULT_CLOUDINARY_REVIEW_VIDEO,
        customPosterUrl: REVIEW_ASSETS.PATIENT_THUMBNAIL,
    },
];

export const FEATURED_VIDEO_STORIES: readonly VideoStory[] =
    RAW_VIDEO_STORIES.map(resolveVideoStory);
