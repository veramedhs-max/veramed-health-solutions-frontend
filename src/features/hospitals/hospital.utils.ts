import {
    HOSPITAL_DEFAULTS,
    HOSPITAL_ROUTES,
} from "./hospital.constants";
import type {
    FeaturedHospital,
    RawHospitalApiItem,
    RawHospitalImageField,
    RawHospitalImageObj,
    RawHospitalSpecialtyObj,
} from "./hospital.types";

function cleanText(value: unknown): string {
    return typeof value === "string" ? value.trim() : "";
}

function extractImageUrl(candidate: RawHospitalImageField | undefined): string {
    if (!candidate) return "";

    if (typeof candidate === "string") {
        return candidate.trim();
    }

    if (typeof candidate === "object") {
        const imgObj = candidate as RawHospitalImageObj;
        return (
            cleanText(imgObj.url) ||
            cleanText(imgObj.secure_url) ||
            cleanText(imgObj.src)
        );
    }

    return "";
}

function extractImageAlt(
    raw: RawHospitalApiItem,
    fallbackAlt: string
): string {
    if (typeof raw.image === "object" && raw.image !== null) {
        const alt = cleanText((raw.image as RawHospitalImageObj).alt);
        if (alt) return alt;
    }
    return fallbackAlt;
}

function resolveHospitalImage(raw: RawHospitalApiItem): string {
    const candidates: Array<RawHospitalImageField | undefined> = [
        raw.image,
        raw.coverImage,
        raw.bannerImage,
        raw.thumbnail,
        raw.images?.[0],
        raw.gallery?.[0],
    ];

    for (const candidate of candidates) {
        const url = extractImageUrl(candidate);
        if (url) return url;
    }

    return HOSPITAL_DEFAULTS.FALLBACK_IMAGE;
}

function resolveCityName(raw: RawHospitalApiItem): string {
    if (typeof raw.location === "object" && raw.location !== null) {
        const city = cleanText(raw.location.city);
        if (city) return city;
    }
    return cleanText(raw.city);
}

function resolveLocationLabel(raw: RawHospitalApiItem): string {
    if (typeof raw.location === "object" && raw.location !== null) {
        const parts = [
            cleanText(raw.location.city),
            cleanText(raw.location.state) || cleanText(raw.location.country),
        ].filter(Boolean);
        if (parts.length > 0) return parts.join(", ");
        if (cleanText(raw.location.address)) {
            return cleanText(raw.location.address);
        }
    }

    const city = cleanText(raw.city);
    const state = cleanText(raw.state);
    const country = cleanText(raw.country);

    if (city && state) return `${city}, ${state}`;
    if (city && country) return `${city}, ${country}`;
    if (city) return `${city}, India`;

    if (typeof raw.location === "string" && cleanText(raw.location)) {
        return cleanText(raw.location);
    }

    if (cleanText(raw.address)) {
        return cleanText(raw.address);
    }

    return HOSPITAL_DEFAULTS.DEFAULT_LOCATION;
}

function resolveAccreditations(raw: RawHospitalApiItem): string[] {
    const collected: string[] = [];

    const pushItem = (val: unknown) => {
        const str = cleanText(val);
        if (!str) return;
        for (const piece of str.split(/[,|/]+/)) {
            const trimmed = piece.trim();
            if (trimmed && !collected.includes(trimmed)) {
                collected.push(trimmed);
            }
        }
    };

    if (Array.isArray(raw.accreditations)) {
        raw.accreditations.forEach(pushItem);
    }
    if (Array.isArray(raw.accreditation)) {
        raw.accreditation.forEach(pushItem);
    } else if (typeof raw.accreditation === "string") {
        pushItem(raw.accreditation);
    }
    if (Array.isArray(raw.certifications)) {
        raw.certifications.forEach(pushItem);
    }

    return collected.slice(0, 3);
}

function resolveSpecialties(raw: RawHospitalApiItem): string[] {
    const sourceList =
        raw.specialties ??
        raw.specialities ??
        raw.keySpecialties ??
        raw.centersOfExcellence ??
        raw.departments ??
        [];

    const labels: string[] = [];

    for (const entry of sourceList) {
        let label = "";
        if (typeof entry === "string") {
            label = entry.trim();
        } else if (typeof entry === "object" && entry !== null) {
            const obj = entry as RawHospitalSpecialtyObj;
            label =
                cleanText(obj.shortLabel) ||
                cleanText(obj.label) ||
                cleanText(obj.name) ||
                cleanText(obj.title);
        }

        if (label && !labels.includes(label)) {
            labels.push(label);
        }
    }

    return labels;
}

function formatCountMetric(
    rawVal: number | string | undefined,
    suffix: string
): string | null {
    if (rawVal === undefined || rawVal === null || rawVal === "") return null;

    if (typeof rawVal === "number" && Number.isFinite(rawVal) && rawVal > 0) {
        return `${rawVal.toLocaleString("en-US")}+ ${suffix}`;
    }

    const text = cleanText(String(rawVal));
    if (!text) return null;
    const numeric = Number(text);
    if (Number.isFinite(numeric) && numeric > 0) {
        return `${numeric.toLocaleString("en-US")}+ ${suffix}`;
    }
    return new RegExp(suffix, "i").test(text) ? text : `${text} ${suffix}`;
}

function formatEstablished(
    rawVal: number | string | undefined
): string | null {
    if (rawVal === undefined || rawVal === null || rawVal === "") return null;
    const text = String(rawVal).trim();
    if (!text) return null;
    return /^est/i.test(text) ? text : `Est. ${text}`;
}

function formatRating(rawVal: number | string | undefined): string | null {
    if (rawVal === undefined || rawVal === null || rawVal === "") return null;
    const parsed = Number(rawVal);
    if (Number.isFinite(parsed) && parsed > 0) {
        return parsed.toFixed(1);
    }
    return null;
}

function buildFallbackDescription(
    hospitalTypeLabel: string,
    cityOrLocation: string,
    totalSpecialitiesRaw: number | string | undefined
): string {
    const countNum = Number(totalSpecialitiesRaw);
    const hasCount = Number.isFinite(countNum) && countNum > 0;

    if (hasCount && cityOrLocation) {
        return `Leading ${hospitalTypeLabel.toLowerCase()} in ${cityOrLocation} offering ${countNum}+ specialized clinical departments and dedicated international patient care.`;
    }

    if (cityOrLocation) {
        return `Renowned ${hospitalTypeLabel.toLowerCase()} in ${cityOrLocation} equipped for complex surgeries and comprehensive international patient support.`;
    }

    return HOSPITAL_DEFAULTS.DEFAULT_DESCRIPTION;
}

export function normalizeHospitalItem(
    raw: RawHospitalApiItem,
    fallbackIndex: number
): FeaturedHospital {
    const id =
        cleanText(raw._id) ||
        cleanText(raw.id) ||
        cleanText(raw.slug) ||
        `hospital-${fallbackIndex}`;

    const name =
        cleanText(raw.name) ||
        cleanText(raw.title) ||
        "Partner Multi-Specialty Hospital";

    const slug =
        cleanText(raw.slug) ||
        name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "") ||
        id;

    const hospitalTypeLabel =
        cleanText(raw.hospitalType) ||
        cleanText(raw.type) ||
        cleanText(raw.category) ||
        "Multi-Super Speciality Hospital";

    const locationLabel = resolveLocationLabel(raw);
    const city = resolveCityName(raw);
    const totalSpecialitiesRaw =
        raw.totalSpecialities ?? raw.totalSpecialties;

    const shortDescription =
        cleanText(raw.shortDescription) ||
        cleanText(raw.tagline) ||
        cleanText(raw.description) ||
        cleanText(raw.overview) ||
        cleanText(raw.about) ||
        buildFallbackDescription(
            hospitalTypeLabel,
            city || locationLabel,
            totalSpecialitiesRaw
        );

    return {
        id,
        slug,
        name,
        hospitalTypeLabel,
        locationLabel,
        image: resolveHospitalImage(raw),
        imageAlt: extractImageAlt(raw, `${name} — ${locationLabel}`),
        accreditations: resolveAccreditations(raw),
        totalSpecialitiesLabel: formatCountMetric(
            totalSpecialitiesRaw,
            "Specialities"
        ),
        bedsLabel: formatCountMetric(
            raw.beds ?? raw.bedCount ?? raw.totalBeds,
            "Beds"
        ),
        establishedLabel: formatEstablished(
            raw.establishedYear ?? raw.established ?? raw.foundedYear
        ),
        doctorsLabel: formatCountMetric(
            raw.doctorsCount ?? raw.totalDoctors,
            "Doctors"
        ),
        ratingLabel: formatRating(raw.rating ?? raw.patientRating),
        shortDescription,
        specialties: resolveSpecialties(raw),
        detailPath: HOSPITAL_ROUTES.hospitalDetail(slug),
        order: typeof raw.order === "number" ? raw.order : fallbackIndex,
    };
}
