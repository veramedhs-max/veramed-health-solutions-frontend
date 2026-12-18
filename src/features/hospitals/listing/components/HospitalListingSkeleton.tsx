import {
    HOSPITAL_LISTING_UI,
} from "../hospitalListing.constants";

const HospitalSkeletonCard = () => {
    return (
        <div className="flex h-full flex-col rounded-[14px] border border-slate-200/90 bg-white p-2.5 shadow-[0_3px_12px_rgba(15,41,66,0.04)] md:p-3">

            <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2.5 min-[380px]:grid-cols-[110px_minmax(0,1fr)] md:grid-cols-1 md:gap-4">

                {/* Hospital Image */}
                <div className="min-h-[110px] rounded-[9px] bg-slate-200 md:aspect-[16/10] md:rounded-xl" />

                {/* Hospital Information */}
                <div className="flex min-w-0 flex-col justify-center gap-2 py-0.5 md:gap-3 md:px-1">

                    {/* Location */}
                    <div className="h-3 w-[55%] rounded-md bg-slate-200" />

                    {/* Hospital Name */}
                    <div className="space-y-1.5">
                        <div className="h-4 w-[90%] rounded-md bg-slate-200 md:h-5" />

                        <div className="h-4 w-[60%] rounded-md bg-slate-200 md:h-5" />
                    </div>

                    {/* Hospital Type */}
                    <div className="h-3 w-[75%] rounded-md bg-slate-200" />

                    {/* Total Specialities */}
                    <div className="h-3.5 w-[45%] rounded-md bg-slate-200" />

                </div>

            </div>

            {/* View Hospital Button */}
            <div className="mt-auto pt-2.5 md:pt-4">
                <div className="h-11 w-full rounded-lg bg-slate-100" />
            </div>

        </div>
    );
};

const HospitalListingSkeleton = () => {
    return (
        <div
            role="status"
            aria-label="Loading hospitals"
        >
            <div
                aria-hidden="true"
                className="grid grid-cols-1 gap-3 motion-safe:animate-pulse md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6"
            >
                {Array.from(
                    {
                        length: HOSPITAL_LISTING_UI.SKELETON_COUNT,
                    },
                    (_, index) => (
                        <HospitalSkeletonCard key={index} />
                    ),
                )}
            </div>
        </div>
    );
};

export default HospitalListingSkeleton;