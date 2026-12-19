import { memo, useState } from "react";
import { ArrowUpRight, Award, BadgeCheck, ShieldCheck } from "lucide-react";

import { HOSPITAL_DETAILS_CERTIFICATES } from "../hospitalDetails.constants";
import {
    getAvailableHospitalValue,
    getHospitalDetailsImageUrl,
} from "../hospitalDetails.utils";
import type { HospitalDetailsCertificate } from "../hospitalDetails.types";

interface CertificateCardProps {
    certificate: HospitalDetailsCertificate;
}

const CertificateCard = ({ certificate }: CertificateCardProps) => {
    const { name, image, issuingOrganization, certificateUrl } = certificate;
    const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

    const imageUrl = getHospitalDetailsImageUrl(image?.url);
    const documentUrl = getHospitalDetailsImageUrl(certificateUrl);
    const organization = getAvailableHospitalValue(issuingOrganization);

    return (
        <article className="relative flex h-full min-w-0 flex-col items-center rounded-2xl border border-slate-200/80 bg-[#FBFCFE] px-3 py-4 text-center transition-all duration-200 hover:border-emerald-300/80 hover:bg-white hover:shadow-[0_10px_22px_-16px_rgba(15,41,66,0.18)] md:px-4 md:py-5">
            {/* Subtle Verified Corner Check */}
            <BadgeCheck
                size={16}
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 text-emerald-600"
            />

            {/* Certificate Image */}
            <div className="flex h-[72px] w-full max-w-[100px] items-center justify-center rounded-xl bg-white p-2 ring-1 ring-slate-100 md:h-[86px] md:max-w-[116px]">
                {imageUrl && imageUrl !== failedImageUrl ? (
                    <img
                        src={imageUrl}
                        alt={`${name} accreditation`}
                        loading="lazy"
                        onError={() => setFailedImageUrl(imageUrl)}
                        className="h-full w-full object-contain"
                    />
                ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                        <Award
                            size={26}
                            strokeWidth={1.7}
                            aria-hidden="true"
                        />
                    </div>
                )}
            </div>

            {/* Certificate Name */}
            <h3 className="font-display mt-3 break-words text-[13.5px] font-bold leading-snug text-[#0F2942] md:text-[15px]">
                {name}
            </h3>

            {/* Issuing Organization */}
            {organization &&
                organization.toLowerCase() !== name.trim().toLowerCase() && (
                    <p className="mt-1 break-words text-[11px] leading-relaxed text-slate-500 md:text-[12.5px]">
                        {organization}
                    </p>
                )}

            {/* Certificate Document Link */}
            {documentUrl && (
                <div className="mt-auto pt-3">
                    <a
                        href={documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${name} certificate, opens in a new tab`}
                        className="inline-flex min-h-[34px] items-center justify-center gap-1 rounded-full border border-slate-200/90 bg-white px-3 py-1 text-[11px] font-bold text-[#0F2942] transition-colors hover:border-[#C81018]/35 hover:bg-[#FFF5F5] hover:text-[#C81018]"
                    >
                        <span>{HOSPITAL_DETAILS_CERTIFICATES.VIEW_CERTIFICATE}</span>
                        <ArrowUpRight size={12.5} aria-hidden="true" />
                    </a>
                </div>
            )}
        </article>
    );
};

interface HospitalDetailsCertificatesProps {
    certificates: readonly HospitalDetailsCertificate[];
}

const HospitalDetailsCertificates = memo(function HospitalDetailsCertificates({
    certificates,
}: HospitalDetailsCertificatesProps) {
    if (certificates.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="hospital-certificates-heading"
            className="border-y border-slate-200/80 bg-white px-4 py-5 sm:rounded-2xl sm:border sm:p-6 md:p-7 sm:shadow-[0_8px_26px_-18px_rgba(15,41,66,0.16)]"
        >
            {/* Section Header */}
            <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200/80 bg-emerald-50 text-emerald-600 sm:h-11 sm:w-11">
                    <ShieldCheck
                        size={19}
                        strokeWidth={1.9}
                        aria-hidden="true"
                    />
                </div>

                <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700 sm:text-[10.5px]">
                        Verified Quality
                    </p>
                    <h2
                        id="hospital-certificates-heading"
                        className="font-display mt-0.5 text-[18px] font-bold leading-snug tracking-[-0.015em] text-[#0F2942] sm:text-[21px] md:text-[23px]"
                    >
                        {HOSPITAL_DETAILS_CERTIFICATES.TITLE}
                    </h2>
                </div>
            </div>

            {/* Certificate Grid */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
                {certificates.map((certificate) => (
                    <CertificateCard
                        key={certificate._id}
                        certificate={certificate}
                    />
                ))}
            </div>
        </section>
    );
});

export default HospitalDetailsCertificates;
