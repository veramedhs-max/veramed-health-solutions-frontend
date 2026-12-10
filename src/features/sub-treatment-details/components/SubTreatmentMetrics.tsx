import { memo } from "react";

import {
    Wallet,
    Building2,
    Clock,
} from "lucide-react";

import type {
    SubTreatmentMetricsProps,
} from "../SubTreatment.types";

const SubTreatmentMetrics = memo(
    function SubTreatmentMetrics({
        treatment,
    }: SubTreatmentMetricsProps) {

        const metrics = [
            {
                id: "cost",
                label: "Indicative Package Cost",
                value: treatment.costRange,
                Icon: Wallet,
                iconClassName: "bg-[#EDF7F6] text-[#128C7E]",
            },
            {
                id: "hospital-stay",
                label: "In-Hospital Admission",
                value: treatment.hospitalStay,
                Icon: Building2,
                iconClassName: "bg-slate-100 text-slate-800",
            },
            {
                id: "recovery",
                label: "Recommended Stay in India",
                value: treatment.recoveryTime,
                Icon: Clock,
                iconClassName: "bg-rose-50 text-[#C81018]",
            },
        ].filter((metric) => Boolean(metric.value));

        if (!metrics.length) return null;

        const gridClassName =
            metrics.length === 3
                ? "sm:grid-cols-3"
                : metrics.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-1";

        return (
            <section
                aria-label="Procedure Facts"
                className="relative z-10 mx-auto -mt-8 max-w-6xl px-3.5 sm:px-6"
            >

                <dl
                    className={`grid grid-cols-1 ${gridClassName} divide-y divide-slate-200/90 rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_32px_-16px_rgba(15,23,42,0.25)] sm:divide-x sm:divide-y-0`}
                >

                    {metrics.map((metric) => {
                        const Icon = metric.Icon;

                        return (
                            <div
                                key={metric.id}
                                className="flex items-center gap-3.5 p-4 sm:p-5"
                            >

                                {/* Metric icon */}
                                <div
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${metric.iconClassName}`}
                                >
                                    <Icon
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />
                                </div>

                                {/* Metric information */}
                                <div className="min-w-0">

                                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                                        {metric.label}
                                    </dt>

                                    <dd className="mt-0.5 break-words font-serif text-[18px] font-bold text-slate-900">
                                        {metric.value}
                                    </dd>

                                </div>

                            </div>
                        );
                    })}

                </dl>

            </section>
        );
    }
);

export default SubTreatmentMetrics;