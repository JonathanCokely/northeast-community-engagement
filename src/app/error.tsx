'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/contexts/LanguageContext';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const { t } = useTranslation();

    useEffect(() => {
        // Log the error to an error reporting service
        console.error('Unhandled Application Error:', error);
    }, [error]);

    return (
        <div className="min-h-[70vh] flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center space-y-8 bg-surface-card p-10 rounded-3xl border border-surface-border shadow-xl">
                <div className="flex justify-center">
                    <div className="p-4 bg-red-50 rounded-full">
                        <AlertTriangle className="w-12 h-12 text-red-600" />
                    </div>
                </div>

                <div className="space-y-3">
                    <h1 className="text-3xl font-extrabold text-text-primary tracking-tight">{t.errors.title}</h1>
                    <p className="text-text-secondary">
                        {t.errors.description}
                    </p>
                    {error.digest && (
                        <p className="text-xs text-text-tertiary font-mono bg-surface-bg p-2 rounded">
                            Error ID: {error.digest}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={reset}
                        className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                        <RefreshCcw size={18} /> {t.errors.tryAgain}
                    </button>
                    <Link
                        href="/"
                        className="btn-outline w-full flex items-center justify-center gap-2"
                    >
                        <Home size={18} /> {t.errors.returnHome}
                    </Link>
                </div>
            </div>
        </div>
    );
}
