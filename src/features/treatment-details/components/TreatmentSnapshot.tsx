import {
    Wallet,
    Building2,
    Clock,
} from "lucide-react";

import type { TreatmentItem } from "@/store/treatmentStore";

interface TreatmentSnapshotProps {
    treatment: TreatmentItem;
}

const TreatmentSnapshot = ({
    treatment,
}: TreatmentSnapshotProps) => {

    const { costRange, hospitalStay, recoveryTime } = treatment;

    const hasSnapshotStats = Boolean(
        costRange || hospitalStay || recoveryTime
    );

    if (!hasSnapshotStats) return null;

    return (
        <section
            aria-label="Key Treatment Snapshot"
            className="max-w-6xl mx-auto px-3.5 sm:px-6 mt-4 sm:mt-5"
        >

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">

                {/* Estimated Cost Card */}

                {costRange && (

                    <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-emerald-600 p-4 shadow-sm flex items-center gap-3.5">

                        <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center shrink-0">

                            <Wallet className="w-5 h-5" />

                        </div>

                        <div className="min-w-0">

                            <span className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-500">

                                Estimated Cost

                            </span>

                            <span className="block text-[15px] font-extrabold text-slate-900 mt-0.5 truncate">

                                {costRange}

                            </span>

                        </div>

                    </div>

                )}

                {/* Hospital Stay Card */}

                {hospitalStay && (

                    <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-slate-800 p-4 shadow-sm flex items-center gap-3.5">

                        <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center shrink-0">

                            <Building2 className="w-5 h-5" />

                        </div>

                        <div className="min-w-0">

                            <span className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-500">

                                Hospital Stay

                            </span>

                            <span className="block text-[15px] font-extrabold text-slate-900 mt-0.5 truncate">

                                {hospitalStay}

                            </span>

                        </div>

                    </div>

                )}

                {/* Recovery Time Card */}

                {recoveryTime && (

                    <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-[#C81018] p-4 shadow-sm flex items-center gap-3.5">

                        <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/70 text-[#C81018] flex items-center justify-center shrink-0">

                            <Clock className="w-5 h-5" />

                        </div>

                        <div className="min-w-0">

                            <span className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-500">

                                Total Stay in India

                            </span>

                            <span className="block text-[15px] font-extrabold text-slate-900 mt-0.5 truncate">

                                {recoveryTime}

                            </span>

                        </div>

                    </div>

                )}

            </div>

        </section>
    );
};

export default TreatmentSnapshot;