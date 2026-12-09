interface TreatmentOverviewProps {
    overview?: string | null;
}

const TreatmentOverview = ({
    overview,
}: TreatmentOverviewProps) => {

    if (!overview?.trim()) return null;

    return (
        <section
            id="overview"
            className="w-full bg-white border-y border-slate-200/90 px-3.5 py-5 sm:rounded-2xl sm:border sm:shadow-sm sm:p-6 scroll-mt-24"
        >

            {/* Section Heading */}

            <div className="flex items-center gap-2.5 mb-3">

                <span className="w-1 h-5 rounded-full bg-[#C81018]" />

                <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">

                    Clinical Overview

                </h2>

            </div>

            {/* Treatment Overview Content */}

            <p className="text-sm text-slate-600 leading-[1.75] whitespace-pre-line">

                {overview}

            </p>

        </section>
    );
};

export default TreatmentOverview;