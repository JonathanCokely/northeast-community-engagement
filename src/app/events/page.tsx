import { EventCard } from '@/components/ui/EventCard';
import { Calendar, Filter, Plus, Search } from 'lucide-react';
import Link from 'next/link';

// Helper function to fetch events from our API
async function getEvents() {
    // Using absolute URL for server-side fetch during build/dev
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/events`, {
        cache: 'no-store' // Keep it dynamic for now
    });

    if (!res.ok) {
        // Return empty array on error so UI doesn't crash completely
        console.error('Failed to fetch events');
        return [];
    }

    return res.json();
}

export default async function EventsPage() {
    const events = await getEvents();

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
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-tertiary">
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search events by keyword or location..."
                        className="input-field pl-10 h-12"
                    />
                </div>

                <button className="btn-outline h-12 px-4 flex items-center gap-2 whitespace-nowrap bg-white">
                    <Filter size={18} />
                    Filters
                </button>

                <select className="input-field h-12 w-full sm:w-48 bg-white cursor-pointer appearance-none">
                    <option>All Categories</option>
                    <option>Environment</option>
                    <option>Community</option>
                    <option>Education</option>
                    <option>Health</option>
                </select>
            </div>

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
