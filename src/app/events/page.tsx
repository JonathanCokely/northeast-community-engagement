import { EventsContent } from '@/components/events/EventsContent';
import prisma from '@/lib/prisma';
import { auth } from '@/auth';

// Helper function to get events directly from the database
async function getEvents(searchParams: { search?: string; category?: string; showHidden?: string }, userId?: string) {
    const filter: any = { AND: [] };

    if (searchParams.search) {
        filter.AND.push({
            OR: [
                { title: { contains: searchParams.search } },
                { description: { contains: searchParams.search } },
                { location: { contains: searchParams.search } },
            ]
        });
    }

    if (searchParams.category && searchParams.category !== 'All Categories') {
        filter.AND.push({ category: searchParams.category });
    }

    const showHidden = searchParams.showHidden === 'true';

    if (userId) {
        if (showHidden) {
            // ONLY show not interested
            filter.AND.push({
                preferences: { some: { userId, type: 'NOT_INTERESTED' } }
            });
        } else {
            // HIDE not interested by default
            filter.AND.push({
                NOT: { preferences: { some: { userId, type: 'NOT_INTERESTED' } } }
            });
        }
    }

    try {
        const events = await prisma.event.findMany({
            where: filter.AND.length > 0 ? filter : {},
            orderBy: { date: 'asc' },
            include: {
                organizer: { select: { name: true, email: true } },
                preferences: userId ? { where: { userId } } : false
            },
        });
        return events;
    } catch (error) {
        console.error('Failed to fetch events:', error);
        return [];
    }
}

export default async function EventsPage({
    searchParams,
}: {
    searchParams: Promise<{ search?: string; category?: string; showHidden?: string }>;
}) {
    const session = await auth();
    const resolvedParams = await searchParams;
    const events = await getEvents(resolvedParams, session?.user?.id);

    return <EventsContent events={events} session={session} />;
}
