'use client';

import dynamic from 'next/dynamic';

const EventMap = dynamic(() => import('./EventMap'), {
    ssr: false,
    loading: () => (
        <div className="h-[650px] w-full bg-surface-card rounded-2xl flex items-center justify-center border border-surface-border">
            <div className="flex flex-col items-center gap-4">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-600"></div>
                <p className="text-text-tertiary">Initializing interactive map...</p>
            </div>
        </div>
    )
});

export default function MapWrapper({ events }: { events: any[] }) {
    return <EventMap events={events} />;
}
