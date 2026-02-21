import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const events = await prisma.event.findMany({
            orderBy: { date: 'asc' },
            include: {
                organizer: { select: { name: true, email: true } },
            },
        });
        return NextResponse.json(events);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch events' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, description, date, location, imageUrl, category, organizerId } = body;

        if (!title || !description || !date || !location || !organizerId) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // MVP Fix: Ensure the mock user exists in the database
        // In a real app with Auth, this wouldn't be necessary as the user would already exist.
        await prisma.user.upsert({
            where: { id: organizerId },
            update: {},
            create: {
                id: organizerId,
                name: 'Community Organizer',
                email: 'organizer@example.com',
                role: 'ADMIN',
            },
        });

        const newEvent = await prisma.event.create({
            data: {
                title,
                description,
                date: new Date(date),
                location,
                imageUrl,
                category,
                organizerId,
            },
        });

        return NextResponse.json(newEvent, { status: 201 });
    } catch (error) {
        console.error('Error creating event:', error);
        return NextResponse.json(
            { error: 'Failed to create event' },
            { status: 500 }
        );
    }
}
