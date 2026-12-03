import {
    CONTACT_PHONE_E164,
    CONTACT_PHONE_WHATSAPP,
    DEFAULT_VIDEO_DURATION_LABEL,
} from "./hero.constants";
import type { SupportChannelId } from "./hero.types";

/**
 * Formats a media duration in seconds into `m:ss`, falling back to the
 * default hero duration label when metadata is unavailable.
 */
export function formatDuration(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds <= 0) {
        return DEFAULT_VIDEO_DURATION_LABEL;
    }
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
}

function openExternalUrl(url: string): void {
    window.open(url, "_blank", "noopener,noreferrer");
}

function buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${CONTACT_PHONE_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens the default external action for a quick-connect support channel.
 */
export function openSupportChannel(channelId: SupportChannelId): void {
    switch (channelId) {
        case "whatsapp":
            openExternalUrl(
                buildWhatsAppUrl(
                    "Hello Veramed Health Solutions (+91 99533 06560), I would like to inquire about medical treatment in India."
                )
            );
            break;
        case "telegram":
            openExternalUrl(`https://t.me/${CONTACT_PHONE_E164}`);
            break;
        case "imo":
            window.location.href = `tel:${CONTACT_PHONE_E164}`;
            break;
        case "embassy":
            openExternalUrl(
                buildWhatsAppUrl(
                    "Hello Veramed Health Solutions (+91 99533 06560), I need Embassy & Medical Visa assistance."
                )
            );
            break;
    }
}
