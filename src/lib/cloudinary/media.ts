export interface CloudinaryMediaUrls {
    videoUrl?: string;
    posterUrl?: string;
}

const CLOUDINARY_UPLOAD_PATH = "/upload/";

export function getCloudinaryMediaUrls(
    rawUrl?: string | null
): CloudinaryMediaUrls {
    const url = rawUrl?.trim();

    if (!url) return {};

    const uploadIndex = url.indexOf(CLOUDINARY_UPLOAD_PATH);

    if (uploadIndex === -1) {
        return { videoUrl: url };
    }

    const insertIndex =
        uploadIndex + CLOUDINARY_UPLOAD_PATH.length;

    const baseUrl =
        url.slice(0, insertIndex);

    const assetPath =
        url.slice(insertIndex);

    const videoUrl =
        `${baseUrl}f_auto,q_auto/${assetPath}`;

    const posterUrl =
        `${baseUrl}so_0,f_webp,q_auto/${assetPath.replace(
            /\.(mp4|mov|webm)$/i,
            ".webp"
        )}`;

    return { videoUrl, posterUrl };
}
