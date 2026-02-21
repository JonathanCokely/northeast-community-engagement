import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { auth } from '@/auth';
import { eventSchema } from '@/lib/validations';
import { ZodError } from 'zod';

export async function GET(request: Request) {
    try {
        const session = await auth();
        const { searchParams } = new URL(request.url);
        const search = searchParams.get('search');
        const category = searchParams.get('category');
        const showHidden = searchParams.get('showHidden') === 'true';
        const interestedOnly = searchParams.get('interestedOnly') === 'true';

        const filter: any = { AND: [] };

        if (search) {
            filter.AND.push({
                OR: [
                    { title: { contains: search } },
                    { description: { contains: search } },
                    { location: { contains: search } },
                ]
            });
        }

        if (category && category !== 'All Categories') {
            filter.AND.push({ category });
        }

        // Handle Preferences
        if (session?.user?.id) {
            const userId = session.user.id;

            if (interestedOnly) {
                filter.AND.push({
                    preferences: {
                        some: { userId, type: 'INTERESTED' }
                    }
                });
            } else if (!showHidden) {
                // By default, hide events session user marked as NOT_INTERESTED
                filter.AND.push({
                    NOT: {
                        preferences: {
                            some: { userId, type: 'NOT_INTERESTED' }
                        }
                    }
                });
            } else if (showHidden) {
                // Only show events marked as NOT_INTERESTED
                filter.AND.push({
                    preferences: {
                        some: { userId, type: 'NOT_INTERESTED' }
                    }
                });
            }
        }

        const events = await prisma.event.findMany({
            where: filter.AND.length > 0 ? filter : {},
            orderBy: { date: 'asc' },
            include: {
                organizer: { select: { name: true, email: true } },
            },
        });
        return NextResponse.json(events);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch events' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const organizerId = session.user.id;

        const body = await request.json();
        const validatedData = eventSchema.parse(body);

        const newEvent = await prisma.event.create({
            data: {
                ...validatedData,
                date: new Date(validatedData.date),
                organizerId,
            },
        });

        return NextResponse.json(newEvent, { status: 201 });
    } catch (error) {
        if (error instanceof ZodError) {
            return NextResponse.json(
                { error: error.issues[0].message, details: error.issues },
                { status: 400 }
            );
        }
        console.error('Error creating event:', error);
        return NextResponse.json(
            { error: 'Failed to create event' },
            { status: 500 }
        );
    }
}
