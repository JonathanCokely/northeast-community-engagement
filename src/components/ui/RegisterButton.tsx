'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function RegisterButton({ eventId }: { eventId: string }) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<'IDLE' | 'SUCCESS' | 'ERROR'>('IDLE');
    const [errorMessage, setErrorMessage] = useState('');

    const handleRegister = async () => {
        setIsSubmitting(true);
        setStatus('IDLE');
        setErrorMessage('');

        try {
            const res = await fetch('/api/registrations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ eventId }),
            });

            if (!res.ok) {
                if (res.status === 401) {
                    window.alert('Your session has expired or is invalid. Please log in again.');
                    router.push('/login');
                    return;
                }
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || 'Failed to register');
            }

            setStatus('SUCCESS');
            router.refresh();
        } catch (err: any) {
            setStatus('ERROR');
            setErrorMessage(err.message || 'Something went wrong');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (status === 'SUCCESS') {
        return (
            <button disabled className="btn-primary w-full py-4 text-lg bg-green-600 border-green-600 opacity-100 cursor-default">
                You're Registered!
            </button>
        );
    }

    return (
        <div className="flex flex-col gap-2">
            <button
                onClick={handleRegister}
                disabled={isSubmitting}
                className="btn-primary w-full py-4 text-lg"
            >
                {isSubmitting ? 'Registering...' : 'Reserve Your Spot'}
            </button>
            {status === 'ERROR' && (
                <p className="text-red-500 text-sm font-medium text-center">{errorMessage}</p>
            )}
        </div>
    );
}
