'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Clock, MapPin, Tag, Type, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export default function CreateEventPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const formData = new FormData(e.currentTarget);
        let uploadedImageUrl = null;

        // 1. Upload the image if one is selected
        if (imageFile) {
            try {
                const uploadData = new FormData();
                uploadData.append('file', imageFile);
                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: uploadData,
                });

                if (!uploadRes.ok) {
                    const errorData = await uploadRes.json();
                    throw new Error(errorData.error || 'Failed to upload image');
                }

                const uploadResult = await uploadRes.json();
                uploadedImageUrl = uploadResult.url;
            } catch (err: any) {
                setError(err.message);
                setIsSubmitting(false);
                return;
            }
        }

        const data = {
            title: formData.get('title'),
            description: formData.get('description'),
            date: `${formData.get('date')}T${formData.get('time')}:00Z`,
            location: formData.get('location'),
            category: formData.get('category'),
            imageUrl: uploadedImageUrl,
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

                        <div className="md:col-span-2">
                            <label htmlFor="image" className="label-text flex items-center gap-2">
                                <ImageIcon size={16} /> Cover Image
                            </label>
                            <div className="mt-2 flex items-center gap-4">
                                <div className="flex-1">
                                    <input
                                        type="file"
                                        id="image"
                                        name="image"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                    <label
                                        htmlFor="image"
                                        className="flex items-center justify-center gap-2 w-full h-32 border-2 border-dashed border-surface-border rounded-2xl cursor-pointer hover:border-brand-300 hover:bg-brand-50 transition-all text-text-tertiary"
                                    >
                                        <ImageIcon size={24} />
                                        <span>{imageFile ? imageFile.name : 'Click to upload event photo'}</span>
                                    </label>
                                </div>

                                {imagePreview && (
                                    <div className="w-32 h-32 rounded-2xl overflow-hidden border border-surface-border shrink-0">
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                )}
                            </div>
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
