'use client';

import { useState, useEffect } from 'react';
import { Heart, XCircle, HeartOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/lib/i18n/contexts/LanguageContext';

interface PreferenceControlsProps {
    eventId: string;
    initialPreference?: 'INTERESTED' | 'NOT_INTERESTED' | null;
    variant?: 'card' | 'detail';
}

export function PreferenceControls({ eventId, initialPreference = null, variant = 'card' }: PreferenceControlsProps) {
    const { t } = useTranslation();
    const router = useRouter();
    const [preference, setPreference] = useState<'INTERESTED' | 'NOT_INTERESTED' | null>(initialPreference);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Sync with initialPreference if it changes externally
    useEffect(() => {
        setPreference(initialPreference);
    }, [initialPreference]);

    const togglePreference = async (type: 'INTERESTED' | 'NOT_INTERESTED') => {
        setIsSubmitting(true);
        try {
            const res = await fetch('/api/preferences', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ eventId, type }),
            });

            if (!res.ok) {
                if (res.status === 401) {
                    window.alert('Your session has expired or is invalid. Please log in again.');
                    router.push('/login');
                    return;
                }
                const errorData = await res.json().catch(() => ({}));
                throw new Error(errorData.error || 'Failed to update preference');
            }

            const data = await res.json();
            setPreference(data.type);
            router.refresh();
        } catch (error: any) {
            console.error('Preference Error:', error);
            window.alert(error.message || 'Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (variant === 'detail') {
        return (
            <div className="flex gap-4 w-full">
                <button
                    onClick={() => togglePreference('INTERESTED')}
                    disabled={isSubmitting}
                    className={`btn-outline flex-1 flex items-center justify-center gap-2 transition-all ${preference === 'INTERESTED'
                        ? 'bg-brand-50 border-brand-500 text-brand-600 shadow-inner'
                        : ''
                        }`}
                >
                    <Heart size={18} fill={preference === 'INTERESTED' ? 'currentColor' : 'none'} />
                    {preference === 'INTERESTED' ? t.eventDetail.interested : t.eventDetail.markInterested}
                </button>
                <button
                    onClick={() => togglePreference('NOT_INTERESTED')}
                    disabled={isSubmitting}
                    className={`btn-outline flex-1 flex items-center justify-center gap-2 transition-all ${preference === 'NOT_INTERESTED'
                        ? 'bg-red-50 border-red-500 text-red-600 shadow-inner'
                        : ''
                        }`}
                >
                    <XCircle size={18} />
                    {preference === 'NOT_INTERESTED' ? t.eventDetail.hidden : t.eventDetail.notInterested}
                </button>
            </div>
        );
    }

    // Card View - Compact Overlay
    return (
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    togglePreference('INTERESTED');
                }}
                disabled={isSubmitting}
                title={t.eventDetail.markInterested}
                className={`p-2 rounded-full shadow-lg backdrop-blur-md transition-all ${preference === 'INTERESTED'
                    ? 'bg-brand-500 text-white hover:bg-brand-600 scale-110'
                    : 'bg-white/90 text-text-tertiary hover:text-brand-500'
                    }`}
            >
                <Heart size={18} fill={preference === 'INTERESTED' ? 'currentColor' : 'none'} />
            </button>
            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    togglePreference('NOT_INTERESTED');
                }}
                disabled={isSubmitting}
                title={t.eventDetail.notInterested}
                className={`p-2 rounded-full shadow-lg backdrop-blur-md transition-all ${preference === 'NOT_INTERESTED'
                    ? 'bg-red-500 text-white hover:bg-red-600 scale-110'
                    : 'bg-white/90 text-text-tertiary hover:text-red-500'
                    }`}
            >
                <XCircle size={18} />
            </button>
        </div>
    );
}
