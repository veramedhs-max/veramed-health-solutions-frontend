import { memo } from "react";
import { HOSPITAL_DETAILS_SKELETON } from "../hospitalDetails.constants";

const HospitalDetailsSkeleton = memo(function HospitalDetailsSkeleton() {
    const { DOCTOR_COUNT } = HOSPITAL_DETAILS_SKELETON;
    const bone = "rounded-md bg-slate-200/80";

    return (
        <div
            role="status"
            aria-label="Loading hospital details"
            aria-busy="true"
            className="min-h-screen bg-[#F6F8FA] motion-safe:animate-pulse"
        >
            {/* Full-Width Hero Skeleton (Matches Redesigned HospitalDetailsHero) */}
            <div
                aria-hidden="true"
                className="border-b border-slate-200/80 bg-white"
            >
                <div className="mx-auto max-w-[1280px] px-4 pt-3.5 pb-6 sm:px-6 sm:pt-5 sm:pb-8 lg:px-8 lg:pt-6 lg:pb-10">
                    {/* Top Bar */}
                    <div className="mb-4 flex items-center justify-between gap-3 sm:mb-6">
                        <div className="h-7 w-20 rounded-full bg-slate-200/80" />
                        <div className="h-7 w-28 rounded-full bg-slate-100" />
                    </div>

                    {/* Split Grid */}
                    <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10">
                        <div className="aspect-[16/10] w-full rounded-2xl bg-slate-200/80 lg:order-2 lg:col-span-5" />

                        <div className="space-y-3 lg:order-1 lg:col-span-7">
                            <div className="h-6 w-40 rounded-full bg-slate-100" />
                            <div className={`${bone} h-7 w-4/5 sm:h-9`} />
                            <div className="h-4 w-1/2 rounded bg-slate-100" />

                            <div className="grid grid-cols-3 gap-2.5 pt-2 sm:gap-3">
                                <div className="h-16 rounded-xl bg-slate-100" />
                                <div className="h-16 rounded-xl bg-slate-100" />
                                <div className="h-16 rounded-xl bg-slate-100" />
                            </div>

                            <div className="grid grid-cols-2 gap-2.5 pt-2 sm:flex sm:gap-3">
                                <div className="h-11 rounded-xl bg-slate-200/80 sm:w-44" />
                                <div className="h-11 rounded-xl bg-slate-100 sm:w-40" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Sections Skeleton (Edge-to-Edge on Mobile, Cards on sm+) */}
            <div
                aria-hidden="true"
                className="mx-auto max-w-[1280px] space-y-2.5 py-2.5 sm:space-y-5 sm:px-6 sm:py-6 md:space-y-6 md:py-8 lg:px-8"
            >
                {/* Overview Skeleton */}
                <div className="border-y border-slate-200/80 bg-white px-4 py-5 sm:rounded-2xl sm:border sm:p-6 md:p-7">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-slate-200/80" />
                        <div className="space-y-1.5">
                            <div className="h-2.5 w-24 rounded bg-slate-100" />
                            <div className={`${bone} h-5 w-48`} />
                        </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                        <div className="h-6 w-20 rounded-full bg-slate-100" />
                        <div className="h-6 w-24 rounded-full bg-slate-100" />
                        <div className="h-6 w-24 rounded-full bg-slate-100" />
                    </div>

                    <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                        <div className={`${bone} h-3 w-full`} />
                        <div className={`${bone} h-3 w-[94%]`} />
                        <div className={`${bone} h-3 w-[88%]`} />
                        <div className={`${bone} h-3 w-[60%]`} />
                    </div>
                </div>

                {/* Doctors Skeleton */}
                <div className="border-y border-slate-200/80 bg-white px-4 py-5 sm:rounded-2xl sm:border sm:p-6 md:p-7">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-slate-200/80" />
                            <div className="space-y-1.5">
                                <div className="h-2.5 w-20 rounded bg-slate-100" />
                                <div className={`${bone} h-5 w-40`} />
                            </div>
                        </div>
                        <div className="h-6 w-20 rounded-full bg-slate-100" />
                    </div>

                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
                        {Array.from({ length: DOCTOR_COUNT }, (_, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-[#FBFCFE] p-3.5"
                            >
                                <div className="h-12 w-12 shrink-0 rounded-xl bg-slate-200/80 sm:h-14 sm:w-14" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-24 rounded-full bg-slate-100" />
                                    <div className={`${bone} h-4 w-3/4`} />
                                    <div className="h-3 w-1/2 rounded bg-slate-100" />
                                    <div className="h-3 w-5/6 rounded bg-slate-100" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
});

export default HospitalDetailsSkeleton;
