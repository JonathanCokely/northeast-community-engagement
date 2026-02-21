import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { auth } from '@/auth';

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const userId = session.user.id;
        const { eventId, type } = await request.json();

        if (!eventId || !['INTERESTED', 'NOT_INTERESTED'].includes(type)) {
            return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
        }

        // Check if user still exists in DB (could be stale session after DB reset)
        const userExists = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true }
        });

        if (!userExists) {
            return NextResponse.json({ error: 'Session expired, please log in again' }, { status: 401 });
        }

        // Toggling logic: 
        // 1. If same preference exists, remove it (toggle off)
        // 2. If different preference exists, update it
        // 3. If none exists, create it

        const existing = await prisma.userEventPreference.findUnique({
            where: {
                userId_eventId: { userId, eventId }
            }
        });

        if (existing) {
            if (existing.type === type) {
                // Remove if clicking the same button again
                await prisma.userEventPreference.delete({
                    where: { id: existing.id }
                });
                return NextResponse.json({ status: 'REMOVED', type: null });
            } else {
                // Update if switching from Interested to Not Interested or vice-versa
                const updated = await prisma.userEventPreference.update({
                    where: { id: existing.id },
                    data: { type }
                });
                return NextResponse.json({ status: 'UPDATED', type: updated.type });
            }
        }

        const created = await prisma.userEventPreference.create({
            data: { userId, eventId, type }
        });

        return NextResponse.json({ status: 'CREATED', type: created.type }, { status: 201 });
    } catch (error) {
        console.error('Error toggling preference:', error);
        return NextResponse.json({ error: 'Failed to update preference' }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const preferences = await prisma.userEventPreference.findMany({
            where: { userId: session.user.id }
        });

        return NextResponse.json(preferences);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch preferences' }, { status: 500 });
    }
}
