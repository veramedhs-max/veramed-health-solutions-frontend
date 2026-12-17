import { memo } from "react";
import { HOSPITAL_DEFAULTS } from "../hospital.constants";

const FeaturedHospitalSkeleton = memo(function FeaturedHospitalSkeleton() {
    return (
        <div
            role="status"
            aria-label="Loading featured hospitals"
            className="flex gap-3.5 overflow-hidden"
        >
            {Array.from({ length: HOSPITAL_DEFAULTS.SKELETON_COUNT }).map(
                (_, index) => (
                    <div
                        key={index}
                        aria-hidden="true"
                        className="w-[304px] shrink-0 animate-pulse overflow-hidden rounded-2xl border border-slate-200/80 bg-white sm:w-[324px]"
                    >
                        <div className="aspect-[4/3] w-full bg-slate-200/80" />
                        <div className="space-y-2.5 p-3.5">
                            <div className="flex justify-between gap-2">
                                <div className="h-3 w-24 rounded bg-slate-100" />
                                <div className="h-4 w-20 rounded-full bg-slate-100" />
                            </div>
                            <div className="h-4 w-3/4 rounded bg-slate-200" />
                            <div className="h-3 w-1/2 rounded bg-slate-100" />
                            <div className="space-y-1.5 pt-1">
                                <div className="h-2.5 w-full rounded bg-slate-100" />
                                <div className="h-2.5 w-4/5 rounded bg-slate-100" />
                            </div>
                            <div className="pt-2">
                                <div className="h-10 w-full rounded-xl bg-slate-200/90" />
                            </div>
                        </div>
                    </div>
                )
            )}
        </div>
    );
});

export default FeaturedHospitalSkeleton;
