import { EventDetailContent } from '@/components/events/EventDetailContent';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { auth } from '@/auth';

async function getEvent(id: string, userId?: string) {
    try {
        return await prisma.event.findUnique({
            where: { id },
            include: {
                organizer: { select: { name: true, email: true } },
                preferences: userId ? { where: { userId } } : false
            },
        });
    } catch (e) {
        console.error('Failed to fetch event:', e);
        return null;
    }
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const session = await auth();
    const { id } = await params;
    const event = await getEvent(id, session?.user?.id);

    if (!event) {
        return (
            <div className="py-20 text-center">
                <h1 className="text-3xl font-bold mb-4 text-text-primary">Event Not Found</h1>
                <Link href="/events" className="btn-primary">Back to Events</Link>
            </div>
        );
    }

    return <EventDetailContent event={event} />;
}
