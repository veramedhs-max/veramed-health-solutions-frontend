import {
    Building2,
    Stethoscope,
    Coins,
    Plane,
    MessageCircle,
    Send,
    Landmark,
} from "lucide-react";

import type {
    ValuePillar,
    QuickChannel,
} from "./hero.types";

export const VALUE_PILLARS: readonly ValuePillar[] = [
    {
        id: "hospitals",
        icon: Building2,
        line1: "Top",
        line2: "Hospitals",
    },
    {
        id: "specialists",
        icon: Stethoscope,
        line1: "Leading",
        line2: "Specialists",
    },
    {
        id: "affordable",
        icon: Coins,
        line1: "Affordable",
        line2: "Treatment",
    },
    {
        id: "visa",
        icon: Plane,
        line1: "Visa &",
        line2: "Travel Support",
    },
];

export const QUICK_CHANNELS: readonly QuickChannel[] = [
    {
        id: "whatsapp",
        label: "WhatsApp",
        icon: MessageCircle,
        iconColorClass: "text-[#25D366]",
    },
    {
        id: "telegram",
        label: "Telegram",
        icon: Send,
        iconColorClass: "text-[#229ED9]",
    },
    {
        id: "imo",
        label: "IMO",
        textBadge: "IMO",
    },
    {
        id: "embassy",
        label: "Embassy",
        subLabel: "Portal",
        icon: Landmark,
        iconColorClass: "text-[#334155]",
    },
];