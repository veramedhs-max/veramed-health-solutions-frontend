// import { getCloudinaryMediaUrls } from "@/lib/cloudinary/media";

// export const HERO_VIDEO_START_DELAY_MS = 5000;
// export const DEFAULT_VIDEO_DURATION_LABEL = "1:28";
// export const DEFAULT_VIDEO_ASPECT = 16 / 10;
// export const MIN_VIDEO_ASPECT = 1.33;
// export const MAX_VIDEO_ASPECT = 1.78;

// export const CONTACT_PHONE_E164 = "+919953306560";

// export const CONTACT_PHONE_WHATSAPP = "919953306560";

// const RAW_VIDEO_URL = import.meta.env.VITE_CLOUDINARY_VIDEO_URL ?? "";

// export const {
//     videoUrl: HERO_VIDEO_URL,
//     posterUrl: HERO_POSTER_URL,
// } = getCloudinaryMediaUrls(RAW_VIDEO_URL);

import { getCloudinaryMediaUrls } from "@/lib/cloudinary/media";

export const HERO_VIDEO_START_DELAY_MS = 5000;
export const DEFAULT_VIDEO_DURATION_LABEL = "1:28";
export const HERO_VIDEO_ASPECT = 16 / 10;

export const CONTACT_PHONE_E164 = "+919953306560";
export const CONTACT_PHONE_WHATSAPP = "919953306560";

export const MAX_SEARCH_QUERY_LENGTH = 150;

const RAW_VIDEO_URL = import.meta.env.VITE_CLOUDINARY_VIDEO_URL ?? "";

export const {
    videoUrl: HERO_VIDEO_URL,
    posterUrl: HERO_POSTER_URL,
} = getCloudinaryMediaUrls(RAW_VIDEO_URL);
