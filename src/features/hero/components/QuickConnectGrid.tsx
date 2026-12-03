
import { memo } from 'react';

import { QUICK_CHANNELS } from '@/features/hero/hero.data';

import type {
    QuickConnectGridProps,
} from '@/features/hero/hero.types';

const QuickConnectGrid = memo(function QuickConnectGrid({
    onChannelClick,
}: QuickConnectGridProps) {
    return (
        <div
            role="group"
            aria-label="Quick Support Channels"
            className="grid grid-cols-4 gap-1.5"
        >
            {QUICK_CHANNELS.map((channel) => {
                const Icon = channel.icon;

                return (
                    <button
                        key={channel.id}
                        type="button"
                        onClick={() => onChannelClick(channel.id)}
                        className="flex min-h-11 min-w-0 flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border-[1.5px] border-[#C80E16] shadow-sm motion-safe:active:scale-95 transition-[transform,scale,background-color] duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2"
                    >
                        {Icon ? (
                            <Icon
                                aria-hidden="true"
                                className={`w-4 h-4 shrink-0 ${channel.iconColorClass ??
                                    'text-[#0F2942]'
                                    }`}
                                strokeWidth={2}
                            />
                        ) : (
                            <span className="inline-flex items-center justify-center px-1.5 rounded-full bg-[#6D4AFF] text-white text-[10px] font-extrabold tracking-tight leading-none h-4">
                                {channel.textBadge}
                            </span>
                        )}

                        <span className="text-[11px] font-semibold text-[#0F2942] leading-tight text-center">
                            {channel.label}

                            {channel.subLabel && (
                                <>
                                    <br />
                                    {channel.subLabel}
                                </>
                            )}
                        </span>
                    </button>
                );
            })}
        </div>
    );
});

export default QuickConnectGrid;
