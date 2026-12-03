export function getVisibleSlideIndices(
    activeIndex: number,
    totalSlides: number
): number[] {
    if (totalSlides <= 0) return [];

    const current =
        ((activeIndex % totalSlides) + totalSlides) % totalSlides;

    const previous =
        (current - 1 + totalSlides) % totalSlides;

    const next =
        (current + 1) % totalSlides;

    return [...new Set([previous, current, next])];
}

export function getVisibleThumbnailIndices(
    activeIndex: number,
    totalSlides: number,
    maxVisible: number
): number[] {
    if (totalSlides <= 0 || maxVisible <= 0) {
        return [];
    }

    const visibleCount = Math.min(totalSlides, maxVisible);

    const current = Math.max(
        0,
        Math.min(activeIndex, totalSlides - 1)
    );

    const half = Math.floor(visibleCount / 2);

    const start = Math.max(
        0,
        Math.min(
            current - half,
            totalSlides - visibleCount
        )
    );

    return Array.from(
        { length: visibleCount },
        (_, index) => start + index
    );
}