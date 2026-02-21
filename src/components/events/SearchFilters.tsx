'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Filter } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';

const categories = [
    'All Categories',
    'Environment',
    'Community',
    'Education',
    'Health',
    'Health & Wellness'
];

export function SearchFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [category, setCategory] = useState(searchParams.get('category') || 'All Categories');

    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());

        if (debouncedSearch) {
            params.set('search', debouncedSearch);
        } else {
            params.delete('search');
        }

        if (category && category !== 'All Categories') {
            params.set('category', category);
        } else {
            params.delete('category');
        }

        const queryString = params.toString();
        router.push(`/events${queryString ? `?${queryString}` : ''}`);
    }, [debouncedSearch, category, router, searchParams]);

    return (
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                    <Search size={18} />
                </div>
                <input
                    type="text"
                    placeholder="Search events by keyword or location..."
                    className="input-field pl-10 h-12"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <select
                className="input-field h-12 w-full sm:w-48 bg-white cursor-pointer appearance-none px-4"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                {categories.map((cat) => (
                    <option key={cat} value={cat}>
                        {cat}
                    </option>
                ))}
            </select>

            <button className="btn-outline h-12 px-4 flex items-center gap-2 whitespace-nowrap bg-white">
                <Filter size={18} />
                More Filters
            </button>
        </div>
    );
}
