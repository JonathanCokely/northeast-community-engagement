import { Calendar, MapPin, Users, Share2, Heart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { RegisterButton } from '@/components/ui/RegisterButton';

import prisma from '@/lib/prisma';

async function getEvent(id: string) {
    try {
        return await prisma.event.findUnique({
            where: { id },
            include: {
                organizer: { select: { name: true, email: true } },
            },
        });
    } catch (e) {
        console.error('Failed to fetch event:', e);
        return null;
    }
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const event = await getEvent(id);

    if (!event) {
        return (
            <div className="py-20 text-center">
                <h1 className="text-3xl font-bold mb-4 text-text-primary">Event Not Found</h1>
                <Link href="/events" className="btn-primary">Back to Events</Link>
            </div>
        );
    }

    const eventDate = new Date(event.date);

    // Default capacity attributes since they are not in our schema
    const attendees = 0;
    const capacity = 50;

    return (
        <div className="py-8 pb-20 max-w-4xl mx-auto">

            <Link href="/events" className="inline-flex items-center text-text-secondary hover:text-brand-600 font-medium mb-8 group transition-colors">
                <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Events
            </Link>

            <div className="bg-surface-card rounded-3xl border border-surface-border overflow-hidden shadow-sm">

                {/* Image Header */}
                <div className="h-64 md:h-80 bg-brand-100 flex items-center justify-center relative overflow-hidden">
                    {event.imageUrl ? (
                        <img
                            src={event.imageUrl}
                            alt={event.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    ) : (
                        <Calendar size={64} className="text-brand-300 opacity-50" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 hidden md:block"></div>
                    <div className="absolute bottom-6 left-6 z-20 hidden md:block">
                        {event.category && (
                            <span className="inline-block px-3 py-1 rounded-full bg-brand-500 text-white text-sm font-semibold tracking-wide uppercase mb-3 text-center">
                                {event.category}
                            </span>
                        )}
                        <h1 className="text-3xl font-extrabold text-white">{event.title}</h1>
                    </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">

                    {/* Main Content */}
                    <div className="flex-1">
                        <div className="md:hidden mb-6">
                            {event.category && (
                                <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold tracking-wide uppercase mb-3">
                                    {event.category}
                                </span>
                            )}
                            <h1 className="text-2xl font-extrabold text-text-primary">{event.title}</h1>
                        </div>

                        <h2 className="text-xl font-bold text-text-primary mb-4 border-b border-surface-border pb-2">About this event</h2>
                        <p className="text-text-secondary leading-relaxed mb-8 whitespace-pre-wrap">
                            {event.description}
                        </p>

                        <h2 className="text-xl font-bold text-text-primary mb-4 border-b border-surface-border pb-2">Organizer</h2>
                        <div className="flex items-center gap-4 bg-surface-bg p-4 rounded-xl border border-surface-border">
                            <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold text-lg">
                                {event.organizer.name?.charAt(0) || 'U'}
                            </div>
                            <div>
                                <p className="font-bold text-text-primary">{event.organizer.name || 'Anonymous'}</p>
                                <p className="text-sm text-text-secondary">Community Organizer</p>
                            </div>
                            <button className="btn-outline ml-auto text-sm px-4 py-2">Contact</button>
                        </div>
                    </div>

                    {/* Sidebar / Actions */}
                    <div className="md:w-80 flex flex-col gap-6">
                        <div className="bg-surface-bg p-6 rounded-2xl border border-surface-border flex flex-col gap-4">

                            <div className="flex items-start text-text-primary">
                                <Calendar size={20} className="text-brand-600 mr-3 mt-0.5 shrink-0" />
                                <div>
                                    <p className="font-medium">
                                        {eventDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                                    </p>
                                    <p className="text-sm text-text-secondary">
                                        {eventDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>

                            <div className="h-px bg-surface-border w-full"></div>

                            <div className="flex items-start text-text-primary">
                                <MapPin size={20} className="text-brand-600 mr-3 mt-0.5 shrink-0" />
                                <div>
                                    <p className="font-medium">{event.location}</p>
                                    <a href="#" className="text-sm text-brand-600 hover:underline">View Map</a>
                                </div>
                            </div>

                            <div className="h-px bg-surface-border w-full"></div>

                            <div className="flex items-start text-text-primary">
                                <Users size={20} className="text-brand-600 mr-3 mt-0.5 shrink-0" />
                                <div>
                                    <p className="font-medium">{attendees} Attending</p>
                                    <p className="text-sm text-text-secondary">{capacity - attendees} spots left!</p>
                                </div>
                            </div>

                            {/* Progress bar for capacity */}
                            <div className="w-full bg-surface-border rounded-full h-2 mt-2">
                                <div className="bg-brand-500 h-2 rounded-full" style={{ width: `${(attendees / capacity) * 100}%` }}></div>
                            </div>

                        </div>

                        <RegisterButton eventId={event.id} />

                        <div className="flex gap-4">
                            <button className="btn-outline flex-1 flex items-center justify-center gap-2">
                                <Heart size={18} /> Save
                            </button>
                            <button className="btn-outline flex-1 flex items-center justify-center gap-2">
                                <Share2 size={18} /> Share
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
