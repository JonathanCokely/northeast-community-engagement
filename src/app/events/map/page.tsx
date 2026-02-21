import MapWrapper from '@/components/events/MapWrapper';
import { Calendar, List } from 'lucide-react';
import Link from 'next/link';

import prisma from '@/lib/prisma';

// Helper function to get events directly from the database
async function getEvents() {
    try {
        return await prisma.event.findMany({
            orderBy: { date: 'asc' },
            include: {
                organizer: { select: { name: true, email: true } },
            },
        });
    } catch (error) {
        console.error('Failed to fetch events:', error);
        return [];
    }
}

export default async function MapPage() {
    const events = await getEvents();

    return (
        <div className="py-8 pb-20 flex flex-col gap-8">
            {/* Header & Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-surface-border pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-2">Neighborhood Event Map</h1>
                    <p className="text-text-secondary max-w-2xl">
                        Explore volunteer opportunities near you. Click on markers to see event details.
                    </p>
                </div>

                <div className="flex w-full md:w-auto gap-3">
                    <Link href="/events" className="btn-outline flex-1 md:flex-none">
                        <List size={18} className="mr-2" />
                        List View
                    </Link>
                    <Link href="/events/calendar" className="btn-outline flex-1 md:flex-none">
                        <Calendar size={18} className="mr-2" />
                        Calendar
                    </Link>
                </div>
            </div>

            {/* Map Area */}
            <div className="relative">
                <MapWrapper events={events} />

                {/* Floating Map Legend/Controls */}
                <div className="absolute top-4 left-14 z-[1000] bg-white/90 backdrop-blur-md p-3 rounded-xl border border-surface-border shadow-soft hidden sm:block">
                    <h4 className="text-xs font-bold text-text-primary mb-2 uppercase tracking-wider">Map Legend</h4>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-xs">
                            <span className="w-3 h-3 rounded-full bg-brand-600"></span>
                            <span>Community Event</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                            <span>Environmental</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats/Summary maybe? */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="card p-6 bg-brand-50 border-brand-100">
                    <p className="text-sm font-medium text-brand-600 mb-1">Total Active Events</p>
                    <h3 className="text-2xl font-bold text-brand-900">{events.length}</h3>
                </div>
                {/* Add more stats here if wanted */}
            </div>
        </div>
    );
}
