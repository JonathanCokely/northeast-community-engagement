'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        const res = await signIn('credentials', {
            email,
            password,
            redirect: false,
        });

        if (res?.error) {
            setError('Invalid email or password');
            setIsSubmitting(false);
        } else {
            router.push('/dashboard');
            router.refresh(); // Force reload to get the new session
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[70vh]">
            <div className="card w-full max-w-md p-8 shadow-xl bg-white border border-surface-border">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-brand-900 tracking-tight">Welcome Back</h1>
                    <p className="text-text-secondary mt-2">Sign in to manage your events and registrations.</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-200 text-sm font-medium text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div>
                        <label className="label-text" htmlFor="email">Email</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                                <Mail size={18} />
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="input-field pl-10 h-12"
                                placeholder="hello@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label-text flex justify-between" htmlFor="password">
                            Password
                            <Link href="#" className="text-brand-600 font-medium hover:underline text-xs">Forgot password?</Link>
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                                <Lock size={18} />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="input-field pl-10 h-12"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button type="submit" disabled={isSubmitting} className="btn-primary w-full h-12 text-lg mt-2">
                        {isSubmitting ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="text-center text-sm text-text-secondary mt-8 pt-6 border-t border-surface-border">
                    Don't have an account?{' '}
                    <Link href="/register" className="text-brand-600 font-bold hover:underline">
                        Sign up <ArrowRight size={14} className="inline mb-0.5" />
                    </Link>
                </p>
            </div>
        </div>
    );
}
