import { memo, useId } from "react";

import {
    RECOMMENDATION_OPTIONS,
} from "../review.constants";

import type {
    Recommendation,
} from "../reviews.types";

interface RecommendationSelectorProps {
    value: Recommendation | "";
    onChange: (value: Recommendation) => void;
    disabled?: boolean;
}

const RecommendationSelector = memo(
    function RecommendationSelector({
        value,
        onChange,
        disabled = false,
    }: RecommendationSelectorProps) {
        const groupName = useId();

        return (
            <fieldset disabled={disabled}>
                <legend className="mb-1.5 text-[13.5px] font-bold text-[#0F2942]">
                    Would You Recommend Veramed?{" "}
                    <span className="text-[#C81018]">*</span>
                </legend>

                <div className="grid grid-cols-3 gap-2">
                    {RECOMMENDATION_OPTIONS.map((option) => {
                        const isSelected = value === option;
                        const isNegative = option === "No";

                        return (
                            <label
                                key={option}
                                className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border text-[12.5px] font-semibold transition-all duration-150 focus-within:ring-2 focus-within:ring-[#008F91]/30 ${
                                    disabled ? "cursor-not-allowed opacity-60" : ""
                                } ${
                                    isSelected
                                        ? isNegative
                                            ? "border-red-500 bg-red-50/90 text-red-700 shadow-2xs"
                                            : "border-[#128C7E] bg-[#EDF7F6] text-[#0E6B60] shadow-2xs"
                                        : "border-slate-200/90 bg-[#FCFDFD] text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                                }`}
                            >
                                <input
                                    type="radio"
                                    name={groupName}
                                    value={option}
                                    checked={isSelected}
                                    onChange={() => onChange(option)}
                                    aria-required="true"
                                    className={`h-3.5 w-3.5 ${
                                        isNegative
                                            ? "accent-red-600"
                                            : "accent-[#128C7E]"
                                    }`}
                                />
                                <span>{option}</span>
                            </label>
                        );
                    })}
                </div>
            </fieldset>
        );
    }
);

export default RecommendationSelector;
