import { Calendar, MapPin, Users } from 'lucide-react';
import Link from 'next/link';

interface EventProps {
    id: string;
    title: string;
    description: string;
    date: Date | string;
    location: string;
    category?: string | null;
    organizer: {
        name: string | null;
    };
}

export function EventCard({ event }: { event: EventProps }) {
    const eventDate = new Date(event.date);

    return (
        <div className="card group hover:-translate-y-1 transition-transform duration-300">

            {/* Card Header Pattern */}
            <div className="h-2 bg-gradient-to-r from-brand-400 to-brand-600"></div>

            <div className="p-6 flex flex-col h-full">
                {event.category && (
                    <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold tracking-wide uppercase mb-4 self-start">
                        {event.category}
                    </span>
                )}

                <h3 className="text-xl font-bold text-text-primary mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors">
                    {event.title}
                </h3>

                <p className="text-text-secondary text-sm mb-6 line-clamp-3 flex-1">
                    {event.description}
                </p>

                <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-text-secondary">
                        <Calendar size={16} className="text-brand-500 mr-2 shrink-0" />
                        <span>{eventDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>

                    <div className="flex items-center text-sm text-text-secondary">
                        <MapPin size={16} className="text-brand-500 mr-2 shrink-0" />
                        <span className="truncate">{event.location}</span>
                    </div>

                    <div className="flex items-center text-sm text-text-secondary">
                        <Users size={16} className="text-brand-500 mr-2 shrink-0" />
                        <span className="truncate">By {event.organizer?.name || 'Community Member'}</span>
                    </div>
                </div>

                <Link href={`/events/${event.id}`} className="btn-secondary w-full group-hover:bg-brand-600 group-hover:text-white mt-auto">
                    View Details
                </Link>
            </div>
        </div>
    );
}
