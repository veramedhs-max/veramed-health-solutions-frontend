import {
    memo,
    useId,
} from "react";

import {
    REVIEW_LIMITS,
} from "../review.constants";

interface FeedbackTextareaProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
}

const FeedbackTextarea = memo(
    function FeedbackTextarea({
        value,
        onChange,
        disabled = false,
    }: FeedbackTextareaProps) {
        const textareaId = useId();
        const counterId = useId();
        const characterCount = value.length;
        const maxLength = REVIEW_LIMITS.MAX_FEEDBACK_LENGTH;
        const hasReachedLimit = characterCount >= maxLength;

        return (
            <div>
                <label
                    htmlFor={textareaId}
                    className="mb-1.5 block text-[13.5px] font-bold text-[#0F2942]"
                >
                    Your Medical Journey & Experience{" "}
                    <span aria-hidden="true" className="text-[#C81018]">
                        *
                    </span>
                </label>

                <div className="relative">
                    <textarea
                        id={textareaId}
                        value={value}
                        disabled={disabled}
                        aria-required="true"
                        aria-describedby={counterId}
                        onChange={(event) => onChange(event.target.value)}
                        maxLength={maxLength}
                        placeholder="Tell us about the doctor, hospital coordination, travel support, or recovery experience..."
                        className="block min-h-[108px] w-full resize-none rounded-xl border border-slate-200/90 bg-[#FCFDFD] px-3.5 pt-2.5 pb-6 text-[13px] leading-relaxed text-[#0F2942] outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-[#008F91] focus:bg-white focus:ring-2 focus:ring-[#008F91]/15 disabled:cursor-not-allowed disabled:opacity-60"
                    />

                    <span
                        id={counterId}
                        className={`pointer-events-none absolute bottom-2 right-3 text-[10.5px] font-medium tabular-nums ${
                            hasReachedLimit ? "text-red-600" : "text-slate-400"
                        }`}
                    >
                        {characterCount} / {maxLength}
                    </span>
                </div>
            </div>
        );
    }
);

export default FeedbackTextarea;
