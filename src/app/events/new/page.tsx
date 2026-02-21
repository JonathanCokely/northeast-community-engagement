'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Clock, MapPin, Tag, Type, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export default function CreateEventPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const formData = new FormData(e.currentTarget);
        const data = {
            title: formData.get('title'),
            description: formData.get('description'),
            date: `${formData.get('date')}T${formData.get('time')}:00Z`,
            location: formData.get('location'),
            category: formData.get('category'),
            organizerId: 'user_mock_123', // Static for now until Auth is built
            imageUrl: formData.get('imageUrl') || null,
        };

        try {
            const res = await fetch('/api/events', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error('Failed to create event');

            router.push('/events');
            router.refresh();
        } catch (err: any) {
            setError(err.message || 'Something went wrong');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="py-8 pb-20 max-w-3xl mx-auto flex flex-col gap-6">

            <Link href="/events" className="inline-flex items-center text-text-secondary hover:text-brand-600 font-medium group transition-colors">
                <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Events
            </Link>

            <div className="bg-surface-card rounded-3xl border border-surface-border p-6 md:p-10 shadow-sm">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-2">Host an Event</h1>
                    <p className="text-text-secondary">
                        Fill out the details below to publish a new volunteer opportunity to the community.
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-200 text-sm font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <label htmlFor="title" className="label-text flex items-center gap-2">
                                <Type size={16} /> Event Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                required
                                placeholder="e.g. Saturday Park Cleanup"
                                className="input-field shadow-sm"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="description" className="label-text">
                                Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                required
                                rows={5}
                                placeholder="Describe what volunteers will be doing..."
                                className="input-field shadow-sm resize-none"
                            />
                        </div>

                        <div>
                            <label htmlFor="date" className="label-text flex items-center gap-2">
                                <Calendar size={16} /> Date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                required
                                className="input-field shadow-sm"
                            />
                        </div>

                        <div>
                            <label htmlFor="time" className="label-text flex items-center gap-2">
                                <Clock size={16} /> Time <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="time"
                                id="time"
                                name="time"
                                required
                                className="input-field shadow-sm"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="location" className="label-text flex items-center gap-2">
                                <MapPin size={16} /> Location / Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                required
                                placeholder="e.g. 123 Community Center Blvd."
                                className="input-field shadow-sm"
                            />
                        </div>

                        <div>
                            <label htmlFor="category" className="label-text flex items-center gap-2">
                                <Tag size={16} /> Category
                            </label>
                            <select
                                id="category"
                                name="category"
                                className="input-field shadow-sm bg-white cursor-pointer appearance-none"
                            >
                                <option value="">Select a category</option>
                                <option value="Environment">Environment</option>
                                <option value="Community">Community & Social</option>
                                <option value="Education">Education</option>
                                <option value="Health">Health & Wellness</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="imageUrl" className="label-text flex items-center gap-2">
                                <ImageIcon size={16} /> Cover Image URL
                            </label>
                            <input
                                type="url"
                                id="imageUrl"
                                name="imageUrl"
                                placeholder="https://example.com/image.jpg"
                                className="input-field shadow-sm"
                            />
                        </div>

                    </div>

                    <div className="h-px bg-surface-border w-full my-4"></div>

                    <div className="flex justify-end gap-4">
                        <Link href="/events" className="btn-outline h-12">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-primary h-12 px-8"
                        >
                            {isSubmitting ? 'Publishing...' : 'Publish Event'}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}
