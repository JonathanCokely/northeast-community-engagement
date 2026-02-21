import { Skeleton } from '@/components/ui/Skeleton';
import { EventCardSkeleton } from '@/components/events/EventCardSkeleton';

export default function EventsLoading() {
    return (
        <div className="py-8 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-2 w-full md:w-1/3">
                    <Skeleton variant="text" className="h-10 w-48" />
                    <Skeleton variant="text" className="h-4 w-64" />
                </div>
                <Skeleton className="h-12 w-32" />
            </div>

            {/* Filter Skeleton */}
            <div className="bg-surface-card p-6 rounded-3xl border border-surface-border">
                <div className="flex flex-col md:flex-row gap-4">
                    <Skeleton className="h-12 flex-1" />
                    <Skeleton className="h-12 w-full md:w-48" />
                </div>
            </div>

            {/* Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <EventCardSkeleton key={i} />
                ))}
            </div>
        </div>
    );
}
