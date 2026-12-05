import {
    memo,
    useEffect,
    useId,
    useRef,
    useState,
} from "react";

import {
    BriefcaseMedical,
    Check,
    ChevronDown,
    X,
} from "lucide-react";

import { SERVICES } from "../review.constants";

import type {
    ReviewService,
} from "../reviews.types";

interface ServiceSelectorProps {
    selectedServices: readonly ReviewService[];
    onSelect: (service: ReviewService) => void;
    disabled?: boolean;
}

const ServiceSelector = memo(function ServiceSelector({
    selectedServices,
    onSelect,
    disabled = false,
}: ServiceSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const buttonId = useId();
    const dropdownId = useId();

    useEffect(() => {
        if (disabled) {
            setIsOpen(false);
        }
    }, [disabled]);

    useEffect(() => {
        if (!isOpen) return;

        const handleOutsideClick = (event: PointerEvent) => {
            if (
                event.target instanceof Node &&
                !containerRef.current?.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                buttonRef.current?.focus();
            }
        };

        document.addEventListener("pointerdown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen]);

    const selectedCount = selectedServices.length;

    return (
        <div
            ref={containerRef}
            onBlur={(event) => {
                if (
                    event.relatedTarget instanceof Node &&
                    !event.currentTarget.contains(event.relatedTarget)
                ) {
                    setIsOpen(false);
                }
            }}
        >
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <label
                    htmlFor={buttonId}
                    className="block text-[13.5px] font-bold text-[#0F2942]"
                >
                    Which Services Did You Use?{" "}
                    <span className="text-[#C81018]">*</span>
                </label>

                <span className="text-[11px] font-medium text-slate-500">
                    Select all that apply
                </span>
            </div>

            <div className="relative">
                <button
                    ref={buttonRef}
                    id={buttonId}
                    type="button"
                    disabled={disabled}
                    aria-expanded={isOpen && !disabled}
                    aria-controls={dropdownId}
                    onClick={() => setIsOpen((previous) => !previous)}
                    className={`flex h-11 w-full items-center gap-2.5 rounded-xl border bg-[#FCFDFD] px-3.5 text-[13px] outline-none transition-colors hover:border-slate-300 focus-visible:ring-2 focus-visible:ring-[#008F91]/25 disabled:cursor-not-allowed disabled:opacity-60 ${
                        isOpen
                            ? "border-[#008F91] ring-2 ring-[#008F91]/15"
                            : "border-slate-200/90"
                    }`}
                >
                    <BriefcaseMedical
                        size={19}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="shrink-0 text-[#128C7E]"
                    />

                    <span
                        className={`flex-1 truncate text-left ${
                            selectedCount === 0
                                ? "text-slate-500"
                                : "font-semibold text-[#0F2942]"
                        }`}
                    >
                        {selectedCount === 0
                            ? "Select one or more services..."
                            : `${selectedCount} ${
                                selectedCount === 1 ? "Service" : "Services"
                            } Selected`}
                    </span>

                    <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                        }`}
                    />
                </button>

                {isOpen && !disabled && (
                    <div
                        id={dropdownId}
                        role="group"
                        aria-labelledby={buttonId}
                        className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-[260px] space-y-0.5 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_12px_30px_-6px_rgba(15,41,66,0.16)]"
                    >
                        {SERVICES.map((item) => {
                            const isSelected = selectedServices.includes(item);

                            return (
                                <button
                                    key={item}
                                    type="button"
                                    role="checkbox"
                                    aria-checked={isSelected}
                                    disabled={disabled}
                                    onClick={() => onSelect(item)}
                                    className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F91]/30 ${
                                        isSelected
                                            ? "bg-[#EDF7F6] font-semibold text-[#0E6B60]"
                                            : "text-slate-700 hover:bg-slate-50"
                                    }`}
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                                            isSelected
                                                ? "border-[#128C7E] bg-[#128C7E] text-white"
                                                : "border-slate-300 bg-white"
                                        }`}
                                    >
                                        {isSelected && (
                                            <Check size={11} strokeWidth={3} />
                                        )}
                                    </span>

                                    <span className="flex-1">{item}</span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {selectedCount > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedServices.map((item) => (
                        <button
                            key={item}
                            type="button"
                            disabled={disabled}
                            onClick={() => onSelect(item)}
                            aria-label={`Remove ${item}`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#128C7E]/25 bg-[#EDF7F6] px-2.5 py-1 text-[11px] font-semibold text-[#0E6B60] transition-colors hover:bg-[#E0F2F0] disabled:opacity-60"
                        >
                            <span>{item}</span>
                            <X size={12} aria-hidden="true" className="shrink-0" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
});

export default ServiceSelector;
