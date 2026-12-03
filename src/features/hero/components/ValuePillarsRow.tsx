import { memo } from 'react';

import { VALUE_PILLARS } from '@/features/hero/hero.data';

const ValuePillarsRow = memo(function ValuePillarsRow() {
    return (
        <ul
            role="list"
            aria-label="Key Healthcare Benefits"
            className="grid grid-cols-4 gap-1 list-none m-0 p-0"
        >
            {VALUE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;

                return (
                    <li
                        key={pillar.id}
                        className="flex min-w-0 flex-col items-center text-center gap-1 px-0.5"
                    >
                        <Icon
                            aria-hidden="true"
                            className="size-[18px] shrink-0 text-[#C81018]"
                            strokeWidth={1.75}
                        />

                        <span className="text-[11px] font-semibold leading-tight text-[#0F2942]">
                            <span className="block">
                                {pillar.line1}
                            </span>

                            <span className="block">
                                {pillar.line2}
                            </span>
                        </span>
                    </li>
                );
            })}
        </ul>
    );
});

export default ValuePillarsRow;