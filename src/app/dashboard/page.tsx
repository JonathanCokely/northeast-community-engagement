import { auth } from "@/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { EventCard } from "@/components/ui/EventCard";
import Link from "next/link";
import { Plus, Calendar as CalendarIcon, MapPin, Heart } from "lucide-react";

async function getDashboardData(userId: string) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
            events: {
                orderBy: { date: 'asc' },
                include: {
                    organizer: { select: { name: true, email: true } },
                    preferences: { where: { userId } }
                }
            },
            registrations: {
                include: {
                    event: {
                        include: {
                            organizer: { select: { name: true, email: true } },
                            preferences: { where: { userId } }
                        }
                    }
                }
            },
            preferences: {
                where: { type: 'INTERESTED' },
                include: {
                    event: {
                        include: {
                            organizer: { select: { name: true, email: true } },
                            preferences: { where: { userId } }
                        }
                    }
                }
            }
        }
    });
    return user;
}

export default async function DashboardPage() {
    const session = await auth();

    if (!session?.user?.id) {
        redirect("/login");
    }

    const userData = (await getDashboardData(session.user.id)) as any;
    const hostedEvents = userData?.events || [];
    const registeredEvents = userData?.registrations.map((r: any) => r.event) || [];
    const interestedEvents = userData?.preferences.map((p: any) => p.event) || [];

    return (
        <div className="py-8 pb-20 flex flex-col gap-10">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-surface-border pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary tracking-tight mb-2">Welcome, {session.user.name}</h1>
                    <p className="text-text-secondary">Manage your community engagement and upcoming events.</p>
                </div>
                <Link href="/events/new" className="btn-primary">
                    <Plus size={18} className="mr-2" />
                    Host an Event
                </Link>
            </div>

            {/* Interested Events Section */}
            <section>
                <div className="flex items-center gap-2 mb-6">
                    <Heart className="text-brand-600" size={24} fill="currentColor" />
                    <h2 className="text-2xl font-bold text-text-primary">Interested Events</h2>
                </div>

                {interestedEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {interestedEvents.map((event: any) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                ) : (
                    <div className="card p-10 text-center bg-surface-card border-dashed border-2">
                        <p className="text-text-secondary mb-4">You haven't marked any events as interested yet.</p>
                        <Link href="/events" className="text-brand-600 font-semibold hover:underline">
                            Explore events you might like
                        </Link>
                    </div>
                )}
            </section>

            {/* Hosted Events Section */}
            <section>
                <div className="flex items-center gap-2 mb-6">
                    <CalendarIcon className="text-brand-600" size={24} />
                    <h2 className="text-2xl font-bold text-text-primary">Events You're Hosting</h2>
                </div>

                {hostedEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {hostedEvents.map((event: any) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                ) : (
                    <div className="card p-10 text-center bg-surface-card border-dashed border-2">
                        <p className="text-text-secondary mb-4">You are not hosting any events yet.</p>
                        <Link href="/events/new" className="text-brand-600 font-semibold hover:underline">
                            Create your first event
                        </Link>
                    </div>
                )}
            </section>

            {/* Registered Events Section */}
            <section>
                <div className="flex items-center gap-2 mb-6">
                    <MapPin className="text-brand-600" size={24} />
                    <h2 className="text-2xl font-bold text-text-primary">Events You're Attending</h2>
                </div>

                {registeredEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {registeredEvents.map((event: any) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                ) : (
                    <div className="card p-10 text-center bg-surface-card border-dashed border-2">
                        <p className="text-text-secondary mb-4">You haven't registered for any events yet.</p>
                        <Link href="/events" className="text-brand-600 font-semibold hover:underline">
                            Discover opportunities near you
                        </Link>
                    </div>
                )}
            </section>

        </div>
    );
}
