
import {
    memo,
    useId,
    useState,
    type FormEvent,
} from 'react';

import { Search } from 'lucide-react';

import {
    MAX_SEARCH_QUERY_LENGTH,
} from '@/features/hero/hero.constants';

interface HeroSearchFormProps {
    onSearch: (query: string) => void;
}

const HeroSearchForm = memo(function HeroSearchForm({
    onSearch,
}: HeroSearchFormProps) {
    const searchInputId = useId();

    const [searchQuery, setSearchQuery] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const normalizedQuery = searchQuery
            .trim()
            .replace(/\s+/g, ' ')
            .slice(0, MAX_SEARCH_QUERY_LENGTH);

        if (!normalizedQuery) return;

        onSearch(normalizedQuery);
    };

    return (
        <form
            onSubmit={handleSubmit}
            role="search"
            aria-label="Healthcare search"
        >
            <label
                htmlFor={searchInputId}
                className="sr-only"
            >
                Search Treatment, Hospital or Doctor
            </label>

            <div className="flex items-center gap-1.5 h-12 p-0.5 pl-3 rounded-full bg-white border border-slate-200 shadow-[0_3px_10px_rgba(15,41,66,0.06)] focus-within:border-[#0F2942] focus-within:ring-1 focus-within:ring-[#0F2942]/20 transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none">

                <Search
                    aria-hidden="true"
                    className="w-4 h-4 text-[#0F2942]/70 shrink-0"
                />

                <input
                    id={searchInputId}
                    type="search"
                    inputMode="search"
                    enterKeyHint="search"
                    autoComplete="off"
                    maxLength={MAX_SEARCH_QUERY_LENGTH}
                    required
                    value={searchQuery}
                    onChange={(e) =>
                        setSearchQuery(e.target.value)
                    }
                    placeholder="Search doctor or treatment..."
                    className="flex-1 min-w-0 h-full bg-transparent text-base text-slate-800 placeholder:text-slate-500 focus:outline-none"
                />

                <button
                    type="submit"
                    className="h-full px-3.5 rounded-full bg-gradient-to-b from-[#D9141C] to-[#A80A10] hover:brightness-105 text-white text-xs font-semibold tracking-wide shadow-sm motion-safe:active:scale-95 transition-[transform,scale,filter] duration-200 motion-reduce:transition-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2"
                >
                    Search
                </button>
            </div>
        </form>
    );
});

export default HeroSearchForm;
