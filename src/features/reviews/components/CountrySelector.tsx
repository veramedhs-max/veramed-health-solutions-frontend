import { memo, useId, useMemo, useState } from "react";

import {
    Check,
    ChevronsUpDown,
    Globe,
    X,
} from "lucide-react";

import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { countryData } from "@/lib/data/countries";

import type {
    ReviewCountry,
} from "../reviews.types";

interface CountrySelectorProps {
    value: ReviewCountry | "";
    onChange: (value: ReviewCountry | "") => void;
    disabled?: boolean;
}

const COUNTRY_OPTIONS = [
    ...countryData,
    { country: "Other", code: "", iso: "GLB" },
];

const CountrySelector = memo(
    function CountrySelector({
        value,
        onChange,
        disabled = false,
    }: CountrySelectorProps) {
        const triggerId = useId();
        const listboxId = useId();
        const [open, setOpen] = useState(false);

        const selectedEntry = useMemo(
            () => COUNTRY_OPTIONS.find((item) => item.country === value),
            [value]
        );

        const handleSelect = (countryName: string) => {
            onChange(countryName === value ? "" : countryName);
            setOpen(false);
        };

        return (
            <div>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                    <label
                        htmlFor={triggerId}
                        className="block text-[13.5px] font-bold text-[#0F2942]"
                    >
                        Your Country{" "}
                        <span className="text-[12px] font-medium text-slate-400">
                            (Optional)
                        </span>
                    </label>

                    {value && !disabled && (
                        <button
                            type="button"
                            onClick={() => onChange("")}
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-500 transition-colors hover:text-[#C81018]"
                        >
                            <X size={12} aria-hidden="true" />
                            <span>Clear</span>
                        </button>
                    )}
                </div>

                <Popover
                    open={open && !disabled}
                    onOpenChange={(nextOpen) => {
                        if (!disabled) setOpen(nextOpen);
                    }}
                >
                    <PopoverTrigger asChild>
                        <button
                            id={triggerId}
                            type="button"
                            role="combobox"
                            disabled={disabled}
                            aria-expanded={open && !disabled}
                            aria-controls={listboxId}
                            className={`flex h-11 w-full items-center gap-2.5 rounded-xl border bg-[#FCFDFD] px-3.5 text-[13px] outline-none transition-colors hover:border-slate-300 focus-visible:ring-2 focus-visible:ring-[#008F91]/20 disabled:cursor-not-allowed disabled:opacity-60 ${
                                open
                                    ? "border-[#008F91] bg-white ring-2 ring-[#008F91]/15"
                                    : "border-slate-200/90"
                            }`}
                        >
                            <Globe
                                size={18}
                                strokeWidth={1.8}
                                aria-hidden="true"
                                className="shrink-0 text-[#128C7E]"
                            />

                            {selectedEntry ? (
                                <span className="flex min-w-0 flex-1 items-center gap-2 text-left">
                                    <span className="rounded bg-[#EDF7F6] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#0E6B60]">
                                        {selectedEntry.iso}
                                    </span>
                                    <span className="truncate font-semibold text-[#0F2942]">
                                        {selectedEntry.country}
                                    </span>
                                </span>
                            ) : (
                                <span className="flex-1 truncate text-left text-slate-500">
                                    Search or select your country...
                                </span>
                            )}

                            <ChevronsUpDown
                                size={16}
                                aria-hidden="true"
                                className="shrink-0 text-slate-400"
                            />
                        </button>
                    </PopoverTrigger>

                    <PopoverContent
                        align="start"
                        sideOffset={6}
                        className="w-[var(--radix-popover-trigger-width)] rounded-xl border border-slate-200 bg-white p-0 shadow-[0_14px_34px_-8px_rgba(15,41,66,0.18)]"
                    >
                        <Command className="bg-white">
                            <CommandInput
                                placeholder="Type country name or code..."
                                className="h-10 text-[13px]"
                            />
                            <CommandList
                                id={listboxId}
                                className="max-h-[230px] overflow-y-auto p-1"
                            >
                                <CommandEmpty className="py-5 text-center text-xs text-slate-500">
                                    No country found.
                                </CommandEmpty>

                                <CommandGroup className="p-0">
                                    {COUNTRY_OPTIONS.map((item) => {
                                        const isSelected = value === item.country;

                                        return (
                                            <CommandItem
                                                key={`${item.iso}-${item.country}`}
                                                value={`${item.country} ${item.iso} ${item.code}`}
                                                onSelect={() => handleSelect(item.country)}
                                                className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] ${
                                                    isSelected
                                                        ? "bg-[#EDF7F6] font-semibold text-[#0E6B60]"
                                                        : "text-slate-700"
                                                }`}
                                            >
                                                <span className="w-7 shrink-0 rounded bg-slate-100 px-1 py-0.5 text-center text-[10px] font-bold tracking-wider text-slate-600">
                                                    {item.iso}
                                                </span>

                                                <span className="flex-1 truncate">
                                                    {item.country}
                                                </span>

                                                {isSelected && (
                                                    <Check
                                                        size={15}
                                                        strokeWidth={2.5}
                                                        aria-hidden="true"
                                                        className="shrink-0 text-[#128C7E]"
                                                    />
                                                )}
                                            </CommandItem>
                                        );
                                    })}
                                </CommandGroup>
                            </CommandList>
                        </Command>
                    </PopoverContent>
                </Popover>
            </div>
        );
    }
);

export default CountrySelector;
