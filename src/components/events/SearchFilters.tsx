'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Filter } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { useTranslation } from '@/lib/i18n/contexts/LanguageContext';

const categoryMap = [
    { id: 'All Categories', key: 'allCategories' },
    { id: 'Environment', key: 'environment' },
    { id: 'Community', key: 'community' },
    { id: 'Education', key: 'education' },
    { id: 'Health', key: 'health' },
];

export function SearchFilters() {
    const { t } = useTranslation();
    const router = useRouter();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [category, setCategory] = useState(searchParams.get('category') || 'All Categories');
    const [showHidden, setShowHidden] = useState(searchParams.get('showHidden') === 'true');

    const debouncedSearch = useDebounce(search, 500);

    // Sync state with URL when it changes externally (e.g. via voice search)
    useEffect(() => {
        const urlSearch = searchParams.get('search') || '';
        const urlCategory = searchParams.get('category') || 'All Categories';
        const urlShowHidden = searchParams.get('showHidden') === 'true';

        if (urlSearch !== search) setSearch(urlSearch);
        if (urlCategory !== category) setCategory(urlCategory);
        if (urlShowHidden !== showHidden) setShowHidden(urlShowHidden);
    }, [searchParams]);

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

        if (showHidden) {
            params.set('showHidden', 'true');
        } else {
            params.delete('showHidden');
        }

        const queryString = params.toString();
        const currentQuery = searchParams.toString();

        // Only push if the query actually changed to avoid infinite cycles
        if (queryString !== currentQuery) {
            router.push(`/events${queryString ? `?${queryString}` : ''}`);
        }
    }, [debouncedSearch, category, showHidden, router, searchParams]);

    return (
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                    <Search size={18} />
                </div>
                <input
                    type="text"
                    placeholder={t.filters.search}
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
                {categoryMap.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                        {(t.filters as any)[cat.key] || cat.id}
                    </option>
                ))}
            </select>

            <button
                onClick={() => setShowHidden(!showHidden)}
                className={`btn-outline h-12 px-4 flex items-center gap-2 whitespace-nowrap transition-colors ${showHidden ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white'
                    }`}
            >
                <Filter size={18} />
                {t.filters.showHidden}
            </button>
        </div>
    );
}
