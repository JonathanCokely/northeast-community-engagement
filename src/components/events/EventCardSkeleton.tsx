import { Skeleton } from '../ui/Skeleton';

export function EventCardSkeleton() {
    return (
        <div className="bg-surface-card rounded-2xl border border-surface-border overflow-hidden flex flex-col h-full shadow-sm">
            {/* Image Placeholder */}
            <Skeleton className="h-48 w-full rounded-none" />

            <div className="p-5 flex flex-col flex-1 gap-3">
                <div className="flex justify-between items-start">
                    {/* Category Label */}
                    <Skeleton className="h-5 w-24 rounded-full" />
                    {/* Share icon placeholder */}
                    <Skeleton className="h-5 w-5 rounded-md" />
                </div>

                {/* Title */}
                <Skeleton className="h-7 w-3/4" />

                {/* Description lines */}
                <div className="space-y-2 mt-1">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </div>

                {/* Info rows */}
                <div className="mt-auto pt-4 space-y-2">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
            </div>
        </div>
    );
}
