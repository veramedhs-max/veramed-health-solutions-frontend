import { memo } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import type { SubTreatmentBreadcrumbProps } from "../SubTreatment.types";

const SubTreatmentBreadcrumb = memo(function SubTreatmentBreadcrumb({
    rootParentInfo,
    midSubParentInfo,
    isChildLevel,
}: SubTreatmentBreadcrumbProps) {
    const rootParentHref = `/treatments/${rootParentInfo.slug}`;

    return (
        <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-2"
        >
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-[13px]">
                <li>
                    <Link
                        to="/treatments"
                        className="rounded px-1 py-0.5 transition-colors hover:bg-slate-100 hover:text-slate-900"
                    >
                        Treatments
                    </Link>
                </li>

                {rootParentInfo.slug && (
                    <li className="inline-flex items-center gap-1">
                        <ChevronRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-slate-400"
                        />
                        <Link
                            to={rootParentHref}
                            className={`rounded px-1 py-0.5 transition-colors ${!isChildLevel
                                ? "font-semibold text-[#C81018] hover:bg-rose-50/70"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                }`}
                        >
                            {rootParentInfo.title}
                        </Link>
                    </li>
                )}

                {isChildLevel && midSubParentInfo?.slug && (
                    <li className="inline-flex items-center gap-1">
                        <ChevronRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-slate-400"
                        />
                        <Link
                            to={`${rootParentHref}/${midSubParentInfo.slug}`}
                            className="rounded px-1 py-0.5 font-semibold text-[#C81018] transition-colors hover:bg-rose-50/70"
                        >
                            {midSubParentInfo.title}
                        </Link>
                    </li>
                )}
            </ol>
        </nav>
    );
});

export default SubTreatmentBreadcrumb;