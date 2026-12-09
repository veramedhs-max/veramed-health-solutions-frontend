const TreatmentDetailSkeleton = () => {
    return (
        <div className="min-h-screen bg-[#F4F7FA] animate-pulse pb-20">

            {/* Hero Skeleton */}

            <div className="bg-white border-b border-slate-200 pt-6 pb-10 px-3.5 sm:px-6">

                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                    {/* Image Skeleton */}

                    <div className="lg:col-span-5 lg:order-2">

                        <div className="aspect-[16/10] rounded-2xl bg-slate-200" />

                    </div>

                    {/* Content Skeleton */}

                    <div className="lg:col-span-7 lg:order-1 space-y-4">

                        <div className="h-5 w-32 rounded-full bg-rose-100" />

                        <div className="h-9 w-3/4 rounded-xl bg-slate-200" />

                        <div className="h-4 w-full rounded bg-slate-200/80" />

                        <div className="h-4 w-2/3 rounded bg-slate-200/80" />

                        {/* CTA Skeleton */}

                        <div className="flex gap-3 pt-2">

                            <div className="h-11 w-44 rounded-full bg-rose-200" />

                            <div className="h-11 w-44 rounded-full bg-slate-200" />

                        </div>

                    </div>

                </div>

            </div>

            {/* Clinical Snapshot Skeleton */}

            <div className="max-w-6xl mx-auto px-3.5 sm:px-6 mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">

                {[0, 1, 2].map((item) => (

                    <div
                        key={item}
                        className="h-24 rounded-2xl bg-white border border-slate-200 shadow-sm"
                    />

                ))}

            </div>

        </div>
    );
};

export default TreatmentDetailSkeleton;