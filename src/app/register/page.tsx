'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, User, ArrowLeft } from 'lucide-react';

export default function RegisterPage() {
    const router = useRouter();
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');
        setSuccess('');

        const formData = new FormData(e.currentTarget);
        const name = formData.get('name');
        const email = formData.get('email');
        const password = formData.get('password');
        const confirmPassword = formData.get('confirmPassword');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setIsSubmitting(false);
            return;
        }

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });

            if (!res.ok) {
                let errorMsg = 'Failed to register';
                try {
                    const data = await res.json();
                    if (data.error) errorMsg = data.error;
                } catch {
                    // Ignore JSON parse errors for HTML 500 pages
                }
                throw new Error(errorMsg);
            }

            setSuccess('Account created successfully! Redirecting...');
            setTimeout(() => {
                router.push('/login');
            }, 2000);

        } catch (err: any) {
            setError(err.message || 'Something went wrong');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[70vh]">
            <div className="card w-full max-w-md p-8 shadow-xl bg-white border border-surface-border">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-brand-900 tracking-tight">Create Account</h1>
                    <p className="text-text-secondary mt-2">Join the neighborhood community platform.</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-200 text-sm font-medium text-center">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 border border-green-200 text-sm font-medium text-center">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                        <label className="label-text" htmlFor="name">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                                <User size={18} />
                            </div>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                className="input-field pl-10 h-11"
                                placeholder="Jane Doe"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label-text" htmlFor="email">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                                <Mail size={18} />
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="input-field pl-10 h-11"
                                placeholder="hello@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label-text" htmlFor="password">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                                <Lock size={18} />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="input-field pl-10 h-11"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label-text" htmlFor="confirmPassword">Confirm Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                                <Lock size={18} />
                            </div>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                required
                                className="input-field pl-10 h-11"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button type="submit" disabled={isSubmitting} className="btn-primary w-full h-12 text-lg mt-4">
                        {isSubmitting ? 'Creating account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="text-center text-sm text-text-secondary mt-8 pt-6 border-t border-surface-border">
                    Already have an account?{' '}
                    <Link href="/login" className="text-brand-600 font-bold hover:underline">
                        <ArrowLeft size={14} className="inline mb-0.5" /> Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
