import { Link } from "react-router-dom";
import { ArrowLeft, Stethoscope } from "lucide-react";

interface TreatmentNotFoundProps {
    error?: string | null;
}

const TreatmentNotFound = ({ error }: TreatmentNotFoundProps) => {
    return (
        <div className="min-h-[70vh] bg-[#F4F7FA] flex flex-col items-center justify-center px-4 text-center">

            <div className="max-w-md w-full rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">

                {/* Error Icon */}

                <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-[#C81018] flex items-center justify-center mx-auto mb-4">

                    <Stethoscope className="w-6 h-6" />

                </div>

                {/* Error Title */}

                <h1 className="text-xl font-bold text-slate-900 mb-2">
                    Treatment Not Found
                </h1>

                {/* Error Description */}

                <p className="text-sm text-slate-600 mb-6 leading-relaxed">

                    {error || "The requested treatment details could not be loaded."}

                </p>

                {/* Back to Treatments Button */}

                <Link
                    to="/treatments"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C81018] hover:bg-[#B00A11] text-white text-xs font-bold transition-all"
                >

                    <ArrowLeft className="w-4 h-4" />

                    <span>Back to All Treatments</span>

                </Link>

            </div>

        </div>
    );
};

export default TreatmentNotFound;