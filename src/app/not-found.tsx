'use client';

import { MapPin, Search, Home, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/contexts/LanguageContext';

export default function NotFound() {
    const { t } = useTranslation();

    return (
        <div className="min-h-[70vh] flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center space-y-8">
                <div className="relative">
                    <div className="text-[150px] font-black text-brand-50 opacity-10 select-none">404</div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="p-5 bg-brand-50 rounded-full animate-bounce">
                            <Search className="w-12 h-12 text-brand-600" />
                        </div>
                    </div>
                </div>

                <div className="space-y-3 relative -mt-10">
                    <h1 className="text-4xl font-extrabold text-text-primary tracking-tight">{t.notFound.title}</h1>
                    <p className="text-text-secondary text-lg">
                        {t.notFound.description}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                    <Link
                        href="/events"
                        className="btn-primary flex items-center justify-center gap-2 py-4"
                    >
                        {t.notFound.exploreEvents}
                    </Link>
                    <Link
                        href="/"
                        className="btn-outline flex items-center justify-center gap-2 py-4"
                    >
                        {t.notFound.returnHome}
                    </Link>
                </div>

                <div className="pt-8 flex justify-center">
                    <button
                        onClick={() => window.history.back()}
                        className="text-brand-600 font-medium flex items-center gap-2 hover:underline focus:outline-none"
                    >
                        <ArrowLeft size={16} /> {t.notFound.goBack}
                    </button>
                </div>
            </div>
        </div>
    );
}
