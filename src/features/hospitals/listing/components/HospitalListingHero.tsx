import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import {
    HOSPITAL_LISTING_HERO,
} from "../hospitalListing.constants";

interface HospitalListingHeroProps {
    children?: ReactNode;
}

const HospitalListingHero = ({
    children,
}: HospitalListingHeroProps) => {
    const {
        TITLE_PREFIX,
        TITLE_HIGHLIGHT,
        TITLE_SUFFIX,
        DESCRIPTION,
    } = HOSPITAL_LISTING_HERO;

    return (
        <section
            aria-labelledby="hospital-listing-heading"
            className="border-b border-slate-200/70 bg-[linear-gradient(140deg,#FFFFFF_55%,#FFF4F4_100%)]"
        >
            <div className="mx-auto max-w-[1280px] px-4 py-5 sm:px-6 md:py-8 lg:px-8 lg:py-12">

                {/* Breadcrumb */}
                <nav
                    aria-label="Breadcrumb"
                    className="mb-4 flex items-center gap-1.5 text-[12px] sm:text-[13px]"
                >
                    <Link
                        to="/"
                        className="text-slate-500 transition-colors hover:text-[#C81018]"
                    >
                        Home
                    </Link>

                    <ChevronRight
                        size={13}
                        className="shrink-0 text-slate-400"
                        aria-hidden="true"
                    />

                    <span
                        aria-current="page"
                        className="font-medium text-[#C81018]"
                    >
                        Hospitals
                    </span>
                </nav>

                {/* Page Heading */}
                <div className="max-w-3xl">
                    <h1
                        id="hospital-listing-heading"
                        className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0F2942] sm:text-[32px] md:text-[38px] lg:text-[42px]"
                    >
                        {TITLE_PREFIX}{" "}

                        <span className="text-[#C81018]">
                            {TITLE_HIGHLIGHT}
                        </span>{" "}

                        {TITLE_SUFFIX}
                    </h1>

                    <p className="mt-2.5 max-w-2xl text-[13px] leading-relaxed text-[#526778] sm:text-[14px] md:text-[15px]">
                        {DESCRIPTION}
                    </p>
                </div>

                {/* Search and Filters */}
                {children && (
                    <div className="mt-5 md:mt-7">
                        {children}
                    </div>
                )}

            </div>
        </section>
    );
};

export default HospitalListingHero;