import {
    HOSPITAL_DETAILS_API_PATH,
    HOSPITAL_DETAILS_OVERVIEW,
    HOSPITAL_DETAILS_UNAVAILABLE_VALUES,
} from "./hospitalDetails.constants";

import type {
    HospitalDetailsData,
    HospitalDetailsDoctor,
    HospitalDetailsDoctorCardData,
    HospitalDetailsDoctorSpecialty,
    HospitalDetailsCertificate,
} from "./hospitalDetails.types";

const UNAVAILABLE_VALUES = new Set<string>(
    HOSPITAL_DETAILS_UNAVAILABLE_VALUES,
);

const normalizeText = (value: string): string => {
    return value
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
};

export const getAvailableHospitalValue = (
    value?: string | null,
): string | null => {
    if (typeof value !== "string") {
        return null;
    }

    const trimmedValue = value.trim();

    return UNAVAILABLE_VALUES.has(
        normalizeText(trimmedValue),
    )
        ? null
        : trimmedValue;
};

export const formatHospitalDetailsLocation = (
    location: HospitalDetailsData["location"],
): string => {
    return [
        getAvailableHospitalValue(location.city),
        getAvailableHospitalValue(location.country),
    ]
        .filter((value): value is string => value !== null)
        .join(", ");
};

export const getHospitalDetailsImageUrl = (
    value?: string | null,
): string | null => {
    const imageUrl = getAvailableHospitalValue(value);

    if (!imageUrl) {
        return null;
    }

    try {
        const url = new URL(imageUrl);

        if (
            !["http:", "https:"].includes(url.protocol) ||
            url.username ||
            url.password
        ) {
            return null;
        }

        return imageUrl;
    } catch {
        return null;
    }
};

export const getHospitalDoctorImageUrl = (
    value?: string | null,
): string | null => {
    return getHospitalDetailsImageUrl(value);
};

export const formatHospitalOverview = (
    overview: string,
): string => {
    const cleanedParagraphs = overview
        .replace(/\r\n?/g, "\n")
        .split(/\n{2,}/)
        .map((paragraph) =>
            paragraph
                .replace(/\s+/g, " ")
                // Fix missing space after periods: "India.Spread" -> "India. Spread"
                .replace(/([a-z0-9])\.(?=[A-Z])/g, "$1. ")
                // Fix missing space before parenthesis: "International(JCI)" -> "International (JCI)"
                .replace(/([a-zA-Z])\(/g, "$1 (")
                // Fix stray spaces around hyphens: "nine- acre" / "post - treatment" -> "nine-acre" / "post-treatment"
                .replace(/([a-zA-Z])\s*-\s+([a-zA-Z])/g, "$1-$2")
                .replace(/([a-zA-Z])\s+-\s*([a-zA-Z])/g, "$1-$2")
                .replace(/\s+([,.;!?])/g, "$1")
                .trim(),
        )
        .filter(Boolean);

    // If the backend returned one dense wall of text, split into crisp 2-sentence paragraphs
    if (cleanedParagraphs.length === 1 && cleanedParagraphs[0].length > 380) {
        const sentences = cleanedParagraphs[0]
            .split(/(?<=[.!?])\s+(?=[A-Z])/)
            .map((s) => s.trim())
            .filter(Boolean);

        if (sentences.length >= 3) {
            const grouped: string[] = [];
            for (let i = 0; i < sentences.length; i += 2) {
                grouped.push(sentences.slice(i, i + 2).join(" "));
            }
            return grouped.join("\n\n");
        }
    }

    return cleanedParagraphs.join("\n\n");
};

export interface HospitalOverviewHighlight {
    readonly id: string;
    readonly label: string;
    readonly tone: "navy" | "teal" | "emerald" | "crimson";
}

export const extractHospitalHighlights = (
    rawOverview: string,
): HospitalOverviewHighlight[] => {
    const text = formatHospitalOverview(rawOverview);
    if (!text) return [];

    const highlights: HospitalOverviewHighlight[] = [];

    const establishedMatch = text.match(
        /\b(?:established|founded)(?:\s+in)?\s+(\d{4})\b/i,
    );
    if (establishedMatch?.[1]) {
        highlights.push({
            id: "established",
            label: `Est. ${establishedMatch[1]}`,
            tone: "navy",
        });
    }

    const bedsMatch = text.match(
        /\b(?:over\s+|more\s+than\s+|capacity\s+of\s+(?:over\s+)?)?(\d{2,4})\s*\+?\s*beds\b/i,
    );
    if (bedsMatch?.[1]) {
        highlights.push({
            id: "beds",
            label: `${Number(bedsMatch[1]).toLocaleString("en-IN")}+ Beds`,
            tone: "teal",
        });
    }

    const hasJci = /\bJCI\b/i.test(text);
    const hasNabh = /\bNABH\b/i.test(text);
    if (hasJci && hasNabh) {
        highlights.push({
            id: "accreditation",
            label: "JCI & NABH",
            tone: "emerald",
        });
    } else if (hasJci) {
        highlights.push({
            id: "accreditation",
            label: "JCI Accredited",
            tone: "emerald",
        });
    } else if (hasNabh) {
        highlights.push({
            id: "accreditation",
            label: "NABH Accredited",
            tone: "emerald",
        });
    }

    if (/\brobotic\b/i.test(text)) {
        highlights.push({
            id: "robotic",
            label: "Robotic Surgery",
            tone: "crimson",
        });
    }

    if (/\binternational patient/i.test(text)) {
        highlights.push({
            id: "intl-desk",
            label: "International Desk",
            tone: "teal",
        });
    }

    return highlights.slice(0, 5);
};

export const getHospitalOverviewPreview = (
    overview: string,
) => {
    const fullText = formatHospitalOverview(overview);

    const maxLength =
        HOSPITAL_DETAILS_OVERVIEW.PREVIEW_LENGTH;

    if (fullText.length <= maxLength) {
        return {
            fullText,
            previewText: fullText,
            canExpand: false,
        };
    }

    // Prefer ending cleanly at a sentence boundary near maxLength
    const sentenceEndMatch = fullText
        .slice(Math.floor(maxLength * 0.65), maxLength + 120)
        .search(/[.!?](?=\s|$)/);

    if (sentenceEndMatch !== -1) {
        const cutIndex =
            Math.floor(maxLength * 0.65) + sentenceEndMatch + 1;
        if (cutIndex < fullText.length) {
            return {
                fullText,
                previewText: fullText.slice(0, cutIndex).trimEnd(),
                canExpand: true,
            };
        }
    }

    const wordBoundary = fullText.lastIndexOf(
        " ",
        maxLength,
    );

    const cutIndex =
        wordBoundary > maxLength / 2
            ? wordBoundary
            : maxLength;

    return {
        fullText,

        previewText: `${fullText
            .slice(0, cutIndex)
            .trimEnd()}...`,

        canExpand: true,
    };
};

const mergeUniqueTextValues = (
    values: readonly string[],
): string[] => {
    const uniqueValues = new Map<string, string>();

    for (const value of values) {
        const cleanedValue =
            getAvailableHospitalValue(value);

        if (!cleanedValue) {
            continue;
        }

        const key = normalizeText(cleanedValue);

        if (!uniqueValues.has(key)) {
            uniqueValues.set(key, cleanedValue);
        }
    }

    return Array.from(uniqueValues.values());
};

const mergeDoctorSpecialties = (
    specialties: HospitalDetailsDoctorSpecialty[],
    specialty: HospitalDetailsDoctorSpecialty | null,
): HospitalDetailsDoctorSpecialty[] => {
    if (!specialty) {
        return specialties;
    }

    const alreadyExists = specialties.some(
        (item) => item._id === specialty._id,
    );

    return alreadyExists
        ? specialties
        : [...specialties, specialty];
};

const getDoctorIdentityKey = (
    doctor: HospitalDetailsDoctor,
): string => {
    if (!doctor.name.trim()) {
        return doctor._id;
    }

    return JSON.stringify([
        normalizeText(doctor.name),
        normalizeText(doctor.hospital),
        normalizeText(doctor.city),
        normalizeText(doctor.designation),
    ]);
};

export const deduplicateHospitalDoctors = (
    doctors: readonly HospitalDetailsDoctor[],
): HospitalDetailsDoctorCardData[] => {
    const uniqueDoctors = new Map<
        string,
        HospitalDetailsDoctorCardData
    >();

    for (const doctor of doctors) {
        const key = getDoctorIdentityKey(doctor);

        const existingDoctor = uniqueDoctors.get(key);

        const { specialty, ...doctorData } = doctor;

        // First occurrence
        if (!existingDoctor) {
            uniqueDoctors.set(key, {
                ...doctorData,

                image:
                    getHospitalDoctorImageUrl(
                        doctor.image,
                    ) ?? "",

                expertise: mergeUniqueTextValues(
                    doctor.expertise ?? [],
                ),

                specialties: specialty
                    ? [specialty]
                    : [],
            });

            continue;
        }

        // Merge duplicate doctor information
        uniqueDoctors.set(key, {
            ...existingDoctor,

            qualification:
                getAvailableHospitalValue(
                    existingDoctor.qualification,
                ) ??
                getAvailableHospitalValue(
                    doctor.qualification,
                ) ??
                "",

            experience:
                getAvailableHospitalValue(
                    existingDoctor.experience,
                ) ??
                getAvailableHospitalValue(
                    doctor.experience,
                ) ??
                "",

            image:
                getHospitalDoctorImageUrl(
                    existingDoctor.image,
                ) ??
                getHospitalDoctorImageUrl(
                    doctor.image,
                ) ??
                "",

            expertise: mergeUniqueTextValues([
                ...existingDoctor.expertise,
                ...(doctor.expertise ?? []),
            ]),

            specialties: mergeDoctorSpecialties(
                existingDoctor.specialties,
                specialty,
            ),
        });
    }

    return Array.from(uniqueDoctors.values());
};

export const getDisplayableHospitalCertificates = (
    certificates: readonly HospitalDetailsCertificate[],
): HospitalDetailsCertificate[] => {
    const now = Date.now();

    return certificates
        .filter((certificate) => {
            const verifiedAt = Date.parse(
                certificate.verifiedAt ?? "",
            );

            const isVerified =
                Number.isFinite(verifiedAt) &&
                verifiedAt <= now;

            const expiryDate = certificate.expiryDate
                ? Date.parse(certificate.expiryDate)
                : null;

            const isNotExpired =
                expiryDate === null ||
                (
                    Number.isFinite(expiryDate) &&
                    expiryDate >= now
                );

            return (
                isVerified &&
                isNotExpired &&
                Boolean(
                    getAvailableHospitalValue(
                        certificate.name,
                    ),
                ) &&
                Boolean(
                    getHospitalDetailsImageUrl(
                        certificate.image?.url,
                    ),
                )
            );
        })
        .sort(
            (first, second) =>
                (first.order ?? 0) -
                (second.order ?? 0),
        );
};

export const getHospitalDetailsApiPath = (
    slug: string,
): string => {
    return `${HOSPITAL_DETAILS_API_PATH}/${encodeURIComponent(
        slug.trim(),
    )}`;
};