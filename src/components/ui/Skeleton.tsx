export interface SkeletonProps {
    className?: string;
    variant?: 'text' | 'rect' | 'circle';
}

export function Skeleton({ className, variant = 'rect' }: SkeletonProps) {
    return (
        <div
            className={`animate-pulse bg-surface-bg border border-surface-border ${variant === 'text' ? 'rounded-md' :
                    variant === 'circle' ? 'rounded-full h-12 w-12 shrink-0' :
                        'rounded-xl'
                } ${className}`}
        ></div>
    );
}
