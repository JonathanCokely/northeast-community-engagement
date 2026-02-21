'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, List, Plus } from 'lucide-react';
import Link from 'next/link';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, getDay } from 'date-fns';
import { useEffect } from 'react';

export default function CalendarPage() {
    const [currentDate, setCurrentDate] = useState(new Date());

    const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    // Determine days to render
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Padding for the grid
    const startDay = getDay(monthStart); // 0 (Sun) - 6 (Sat)
    const emptyPrefixDays = Array.from({ length: startDay }).map((_, i) => i);

    const [events, setEvents] = useState<any[]>([]);

    useEffect(() => {
        async function fetchEvents() {
            try {
                const res = await fetch('/api/events');
                if (res.ok) {
                    const data = await res.json();
                    setEvents(data);
                }
            } catch (error) {
                console.error("Failed to fetch events", error);
            }
        }
        fetchEvents();
    }, []);

    return (
        <div className="py-8 pb-20 flex flex-col gap-8">

            {/* Header & Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-surface-border">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-2">Event Calendar</h1>
                    <p className="text-text-secondary">View all upcoming community events by date.</p>
                </div>

                <div className="flex w-full md:w-auto gap-3">
                    <Link href="/events" className="btn-outline flex-1 md:flex-none bg-white">
                        <List size={18} className="mr-2" />
                        List View
                    </Link>
                    <Link href="/events/new" className="btn-primary flex-1 md:flex-none">
                        <Plus size={18} className="mr-2" />
                        Post Event
                    </Link>
                </div>
            </div>

            {/* Calendar Controls */}
            <div className="flex items-center justify-between bg-surface-card p-4 rounded-t-2xl border border-surface-border border-b-0">
                <h2 className="text-2xl font-bold text-text-primary w-48">
                    {format(currentDate, 'MMMM yyyy')}
                </h2>
                <div className="flex gap-2">
                    <button onClick={handlePrevMonth} className="p-2 btn-outline border-transparent hover:bg-surface-bg bg-white rounded-xl">
                        <ChevronLeft size={24} />
                    </button>
                    <button onClick={() => setCurrentDate(new Date())} className="btn-outline border-transparent hover:bg-surface-bg bg-white px-4">
                        Today
                    </button>
                    <button onClick={handleNextMonth} className="p-2 btn-outline border-transparent hover:bg-surface-bg bg-white rounded-xl">
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="bg-surface-card border border-surface-border rounded-b-2xl shadow-sm overflow-hidden">

                {/* Days of Week Header */}
                <div className="grid grid-cols-7 border-b border-surface-border bg-surface-bg/50">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="py-3 text-center text-sm font-semibold text-text-secondary uppercase">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 bg-surface-border gap-px">
                    {/* Empty cells for start of month */}
                    {emptyPrefixDays.map(i => (
                        <div key={`empty-${i}`} className="bg-white min-h-[120px] p-2 opacity-50" />
                    ))}

                    {daysInMonth.map(day => {
                        const isToday = isSameDay(day, new Date());
                        const eventsForDay = events.filter(e => isSameDay(new Date(e.date), day));

                        return (
                            <div
                                key={day.toISOString()}
                                className={`bg-white min-h-[120px] p-2 transition-colors hover:bg-brand-50/30 ${isToday ? 'bg-brand-50/50 relative' : ''}`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${isToday ? 'bg-brand-600 text-white shadow-sm' : 'text-text-primary'}`}>
                                        {format(day, 'd')}
                                    </span>
                                    {eventsForDay.length > 0 && (
                                        <span className="text-xs text-text-tertiary font-medium mt-1">
                                            {eventsForDay.length} {eventsForDay.length === 1 ? 'Event' : 'Events'}
                                        </span>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1 overflow-y-auto max-h-[80px]">
                                    {eventsForDay.map((event, index) => {
                                        // Assign a random but consistent color for visual variety based on index
                                        const colors = ['bg-brand-500', 'bg-accent-500', 'bg-brand-700', 'bg-green-600', 'bg-purple-600'];
                                        const color = colors[index % colors.length];
                                        return (
                                            <Link href={`/events/${event.id}`} key={event.id}>
                                                <div
                                                    className={`${color} text-white text-xs px-2 py-1 rounded-md truncate shadow-sm cursor-pointer hover:opacity-90 transition-opacity`}
                                                    title={event.title}
                                                >
                                                    {event.title}
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}

                    {/* Pad trailing cells to maintain grid shape if needed... */}
                </div>
            </div>

        </div>
    );
}
