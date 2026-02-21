import { EventCard } from '@/components/ui/EventCard';
import { Calendar, Plus } from 'lucide-react';
import Link from 'next/link';
import { SearchFilters } from '@/components/events/SearchFilters';
import prisma from '@/lib/prisma';

// Helper function to get events directly from the database
async function getEvents(searchParams: { search?: string; category?: string }) {
    const filter: any = {};
    if (searchParams.search) {
        filter.OR = [
            { title: { contains: searchParams.search } },
            { description: { contains: searchParams.search } },
            { location: { contains: searchParams.search } },
        ];
    }
    if (searchParams.category && searchParams.category !== 'All Categories') {
        filter.category = searchParams.category;
    }

    try {
        return await prisma.event.findMany({
            where: filter,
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

export default async function EventsPage({
    searchParams,
}: {
    searchParams: Promise<{ search?: string; category?: string }>;
}) {
    const resolvedParams = await searchParams;
    const events = await getEvents(resolvedParams);

    return (
        <div className="py-8 pb-20 flex flex-col gap-8">

            {/* Header & Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-surface-border pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-2">Explore Events</h1>
                    <p className="text-text-secondary max-w-2xl">
                        Find and join upcoming volunteer opportunities in your neighborhood.
                    </p>
                </div>

                <div className="flex w-full md:w-auto gap-3">
                    <Link href="/events/calendar" className="btn-outline flex-1 md:flex-none">
                        <Calendar size={18} className="mr-2" />
                        Calendar View
                    </Link>
                    <Link href="/events/new" className="btn-primary flex-1 md:flex-none">
                        <Plus size={18} className="mr-2" />
                        Post Event
                    </Link>
                </div>
            </div>

            {/* Filters Bar */}
            <SearchFilters />

            {/* Events Grid */}
            {events.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events.map((event: any) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-surface-card rounded-2xl border border-dashed border-surface-border">
                    <div className="w-16 h-16 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-text-primary mb-2">No upcoming events</h3>
                    <p className="text-text-secondary max-w-md mx-auto mb-6">
                        There are no volunteer events scheduled at the moment. Be the first to organize one!
                    </p>
                    <Link href="/events/new" className="btn-primary">
                        Create an Event
                    </Link>
                </div>
            )}

        </div>
    );
}
