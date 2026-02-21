import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { auth } from '@/auth';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const eventId = searchParams.get('eventId');

        const filter: any = {};
        if (userId) filter.userId = userId;
        if (eventId) filter.eventId = eventId;

        const registrations = await prisma.registration.findMany({
            where: filter,
            include: {
                user: { select: { name: true, email: true } },
                event: { select: { title: true, date: true, location: true } }
            }
        });

        return NextResponse.json(registrations);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch registrations' },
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
        const userId = session.user.id;

        const body = await request.json();
        const { eventId } = body;

        if (!eventId) {
            return NextResponse.json(
                { error: 'Event ID is required' },
                { status: 400 }
            );
        }

        const newRegistration = await prisma.registration.create({
            data: {
                userId,
                eventId,
                status: 'REGISTERED',
            },
        });

        return NextResponse.json(newRegistration, { status: 201 });
    } catch (error: any) {
        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'User is already registered for this event' },
                { status: 409 }
            );
        }
        console.error('Error creating registration:', error);
        return NextResponse.json(
            { error: 'Failed to create registration' },
            { status: 500 }
        );
    }
}
