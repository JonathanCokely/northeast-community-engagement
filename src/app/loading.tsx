import { Skeleton } from '@/components/ui/Skeleton';
import { EventCardSkeleton } from '@/components/events/EventCardSkeleton';

export default function RootLoading() {
    return (
        <div className="py-12 space-y-12">
            {/* Hero Skeleton */}
            <div className="flex flex-col items-center text-center space-y-4 max-w-3xl mx-auto">
                <Skeleton variant="text" className="h-6 w-32 rounded-full" />
                <Skeleton variant="text" className="h-16 w-full" />
                <Skeleton variant="text" className="h-6 w-5/6" />
                <div className="flex gap-4 pt-4">
                    <Skeleton className="h-12 w-32" />
                    <Skeleton className="h-12 w-32" />
                </div>
            </div>

            {/* Stats Skeleton */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-surface-card p-6 rounded-3xl border border-surface-border space-y-2">
                        <Skeleton variant="text" className="h-4 w-24 mx-auto" />
                        <Skeleton variant="text" className="h-8 w-16 mx-auto" />
                    </div>
                ))}
            </div>

            {/* Upcoming Events Section */}
            <div className="space-y-6">
                <div className="flex justify-between items-end">
                    <div className="space-y-2">
                        <Skeleton variant="text" className="h-8 w-48" />
                        <Skeleton variant="text" className="h-4 w-64" />
                    </div>
                    <Skeleton variant="text" className="h-4 w-24" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(3)].map((_, i) => (
                        <EventCardSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}
