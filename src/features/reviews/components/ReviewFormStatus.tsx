import { memo } from "react";

import {
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

interface ReviewFormStatusProps {
    error: string;
    successMessage: string;
}

const ReviewFormStatus = memo(
    function ReviewFormStatus({
        error,
        successMessage,
    }: ReviewFormStatusProps) {

        return (
            <>
                {/* Error Message */}
                <div role="alert" aria-atomic="true">
                    {error && (
                        <div
                            className="flex items-start gap-2
                rounded-lg border border-red-200
                bg-red-50 px-3 py-2
                text-[11px] font-medium
                text-red-600"
                        >
                            <AlertCircle
                                size={15}
                                aria-hidden="true"
                                className="shrink-0"
                            />

                            <span className="min-w-0 break-words">
                                {error}
                            </span>
                        </div>
                    )}
                </div>

                {/* Success Message */}
                <div role="status" aria-atomic="true">
                    {!error && successMessage && (
                        <div
                            className="flex items-center gap-2
                rounded-lg border border-emerald-200
                bg-emerald-50 px-3 py-2
                text-[11px] font-medium
                text-emerald-700"
                        >
                            <CheckCircle2
                                size={15}
                                aria-hidden="true"
                                className="shrink-0"
                            />

                            <span className="min-w-0 break-words">
                                {successMessage}
                            </span>
                        </div>
                    )}
                </div>
            </>
        );
    }
);

export default ReviewFormStatus;