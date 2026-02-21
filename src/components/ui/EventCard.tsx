import { Calendar, MapPin, Users } from 'lucide-react';
import Link from 'next/link';
import { PreferenceControls } from './PreferenceControls';

interface EventProps {
    id: string;
    title: string;
    description: string;
    date: Date | string;
    location: string;
    category?: string | null;
    imageUrl?: string | null;
    organizer: {
        name: string | null;
    };
    preferences?: Array<{ type: string }>;
}

export function EventCard({ event }: { event: EventProps }) {
    const eventDate = new Date(event.date);

    return (
        <div className="card group hover:-translate-y-1 transition-transform duration-300 overflow-hidden">
            {/* Image Header */}
            <div className="h-48 overflow-hidden relative bg-brand-50 flex items-center justify-center">
                {event.imageUrl ? (
                    <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="flex flex-col items-center gap-2 text-brand-200">
                        <Calendar size={48} />
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-400/10 to-brand-600/10"></div>
                    </div>
                )}

                {event.category && (
                    <span className="absolute top-4 left-4 inline-block px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-brand-700 text-xs font-semibold tracking-wide uppercase shadow-sm z-10">
                        {event.category}
                    </span>
                )}

                <PreferenceControls
                    eventId={event.id}
                    initialPreference={event.preferences?.[0]?.type as any}
                />
            </div>

            <div className="p-6 flex flex-col h-full">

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
