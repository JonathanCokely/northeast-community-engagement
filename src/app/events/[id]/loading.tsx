import { Skeleton } from '@/components/ui/Skeleton';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EventDetailLoading() {
    return (
        <div className="py-8 pb-20 max-w-4xl mx-auto">
            <div className="inline-flex items-center text-text-secondary mb-8">
                <ArrowLeft size={18} className="mr-2" />
                <span>Back to Events</span>
            </div>

            <div className="bg-surface-card rounded-3xl border border-surface-border overflow-hidden shadow-sm">
                {/* Header Skeleton */}
                <Skeleton variant="rect" className="h-64 md:h-80 rounded-none" />

                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
                    {/* Main Content Skeleton */}
                    <div className="flex-1 space-y-8">
                        <div>
                            <Skeleton variant="text" className="h-8 w-1/3 mb-4" />
                            <div className="space-y-2">
                                <Skeleton variant="text" />
                                <Skeleton variant="text" />
                                <Skeleton variant="text" />
                                <Skeleton variant="text" className="w-2/3" />
                            </div>
                        </div>

                        <div>
                            <Skeleton variant="text" className="h-8 w-1/4 mb-4" />
                            <div className="flex items-center gap-4 bg-surface-bg p-4 rounded-xl border border-surface-border">
                                <Skeleton variant="circle" />
                                <div className="space-y-2 flex-1">
                                    <Skeleton variant="text" className="h-4 w-32" />
                                    <Skeleton variant="text" className="h-3 w-48" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Skeleton */}
                    <div className="md:w-80 flex flex-col gap-6">
                        <div className="bg-surface-bg p-6 rounded-2xl border border-surface-border space-y-6">
                            <div className="flex gap-3">
                                <Skeleton variant="circle" className="h-5 w-5" />
                                <div className="space-y-2 flex-1">
                                    <Skeleton variant="text" className="h-4 w-3/4" />
                                    <Skeleton variant="text" className="h-3 w-1/2" />
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Skeleton variant="circle" className="h-5 w-5" />
                                <div className="space-y-2 flex-1">
                                    <Skeleton variant="text" className="h-4 w-3/4" />
                                    <Skeleton variant="text" className="h-3 w-1/2" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Skeleton variant="text" className="h-4 w-full" />
                                <Skeleton variant="rect" className="h-2 w-full rounded-full" />
                            </div>
                        </div>
                        <Skeleton variant="rect" className="h-12 w-full" />
                        <div className="flex gap-4">
                            <Skeleton variant="rect" className="h-10 flex-1" />
                            <Skeleton variant="rect" className="h-10 flex-1" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
