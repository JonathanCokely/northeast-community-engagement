import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { auth } from '@/auth';
import { joinEventSchema } from '@/lib/validations';
import { ZodError } from 'zod';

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

        // Check if user still exists in DB (could be stale session after DB reset)
        const userExists = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true }
        });

        if (!userExists) {
            return NextResponse.json({ error: 'Session expired, please log in again' }, { status: 401 });
        }

        const body = await request.json();
        const { eventId } = joinEventSchema.parse(body);

        const newRegistration = await prisma.registration.create({
            data: {
                userId,
                eventId,
                status: 'REGISTERED',
            },
        });

        return NextResponse.json(newRegistration, { status: 201 });
    } catch (error: any) {
        if (error instanceof ZodError) {
            return NextResponse.json(
                { error: error.issues[0].message, details: error.issues },
                { status: 400 }
            );
        }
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
