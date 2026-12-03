import type { RefObject } from "react";
import type { LucideIcon } from "lucide-react";

export type SupportChannelId = "whatsapp" | "telegram" | "imo" | "embassy";

export type FeaturePillarId =
    | "hospitals"
    | "specialists"
    | "affordable"
    | "visa";

export interface HeroSectionMobProps {
    videoRef?: RefObject<HTMLDivElement | null>;
    contentRef?: RefObject<HTMLDivElement | null>;
    onPlanTreatment?: () => void;
    onContactUs?: () => void;
    onChannelSelect?: (channelId: SupportChannelId) => void;
    onSearch?: (query: string) => void;
}

export interface ValuePillar {
    readonly id: FeaturePillarId;
    readonly icon: LucideIcon;
    readonly line1: string;
    readonly line2: string;
}

export interface QuickChannel {
    readonly id: SupportChannelId;
    readonly label: string;
    readonly subLabel?: string;
    readonly icon?: LucideIcon;
    readonly iconColorClass?: string;
    readonly textBadge?: string;
}

export interface QuickConnectGridProps {
    onChannelClick: (channelId: SupportChannelId) => void;
}
