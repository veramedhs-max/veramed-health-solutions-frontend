interface CloudinaryImageOptions {
    width: number;
    height?: number;
    quality?: 'auto' | 'auto:good' | 'auto:eco' | 'auto:best';
    crop?: 'fill' | 'fit' | 'limit';
    gravity?: 'auto' | 'center' | 'face';
}

export function getOptimizedCloudinaryImage(
    rawUrl: string,
    {
        width,
        height,
        quality = 'auto',
        crop = 'limit',
        gravity,
    }: CloudinaryImageOptions
): string {
    const url = rawUrl.trim();

    if (!url) return '';

    // Only transform standard Cloudinary image delivery URLs.
    if (
        !/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/v\d+\//.test(url)
    ) {
        return url;
    }

    const transformations = [
        'f_auto',
        `q_${quality}`,
        `w_${width}`,
        height ? `h_${height}` : undefined,
        `c_${crop}`,
        crop === 'fill' && gravity
            ? `g_${gravity}`
            : undefined,
    ]
        .filter(Boolean)
        .join(',');

    return url.replace(
        '/image/upload/',
        `/image/upload/${transformations}/`
    );
}