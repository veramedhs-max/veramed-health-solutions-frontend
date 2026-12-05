import { memo, useId } from "react";

interface ConsentCheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
}

const ConsentCheckbox = memo(
    function ConsentCheckbox({
        checked,
        onChange,
        disabled = false,
    }: ConsentCheckboxProps) {
        const checkboxId = useId();

        return (
            <label
                htmlFor={checkboxId}
                className={`flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-[#F8FAFA] p-3 transition-colors hover:border-slate-300/80 ${
                    disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
                }`}
            >
                <input
                    id={checkboxId}
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={(event) => onChange(event.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#128C7E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008F91] disabled:cursor-not-allowed"
                />

                <span className="text-[11.5px] leading-[1.45] text-slate-600">
                    Allow Veramed to share this review and uploaded photos to help
                    guide future international patients (with your consent).
                </span>
            </label>
        );
    }
);

export default ConsentCheckbox;
