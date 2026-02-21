import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // 1. Clean existing data
    await prisma.registration.deleteMany();
    await prisma.event.deleteMany();
    await prisma.user.deleteMany();

    // 2. Create Users
    const password = await bcrypt.hash('password123', 10);

    const admin = await prisma.user.create({
        data: {
            name: 'Admin User',
            email: 'admin@neengage.com',
            password,
            role: 'ADMIN',
        },
    });

    const user1 = await prisma.user.create({
        data: {
            name: 'John Doe',
            email: 'john@example.com',
            password,
            role: 'USER',
        },
    });

    const user2 = await prisma.user.create({
        data: {
            name: 'Jane Smith',
            email: 'jane@example.com',
            password,
            role: 'USER',
        },
    });

    console.log(`✅ Created ${3} users`);

    // 3. Create Events
    const events = [
        {
            title: 'Northeast Neighborhood Cleanup',
            description: 'Join us for our monthly neighborhood cleanup! We will be meeting at the community center and heading out to clear litter from our local parks and streets. Supplies provided.',
            date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            location: 'Independence Plaza Park',
            category: 'Environment',
            latitude: 39.1035,
            longitude: -94.5512,
            organizerId: admin.id,
        },
        {
            title: 'Community Garden Workshop',
            description: 'Learn the basics of urban gardening and help us prepare the community garden for the spring season. We will be planting seeds and repairing raised beds.',
            date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
            location: 'Northeast Community Garden',
            category: 'Environment',
            latitude: 39.1158,
            longitude: -94.5385,
            organizerId: admin.id,
        },
        {
            title: 'ESL Tutoring Session',
            description: 'Help our community members improve their English skills. No prior teaching experience required, we will provide materials and guidance.',
            date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            location: 'Northeast Public Library',
            category: 'Education',
            latitude: 39.1121,
            longitude: -94.5423,
            organizerId: user1.id,
        },
        {
            title: 'Free Health Screening',
            description: 'Local health professionals will be providing free blood pressure and glucose screenings. Open to all residents.',
            date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
            location: 'Mattie Rhodes Center',
            category: 'Health',
            latitude: 39.1089,
            longitude: -94.5356,
            organizerId: user2.id,
        },
        {
            title: 'Neighborhood Block Party',
            description: 'Celebrate our community with food, music, and activities for the whole family! Bring a dish to share and meet your neighbors.',
            date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            location: 'Scarritt Renaissance',
            category: 'Community',
            latitude: 39.1189,
            longitude: -94.5298,
            organizerId: admin.id,
        }
    ];

    for (const event of events) {
        await prisma.event.create({ data: event });
    }

    console.log(`✅ Created ${events.length} events`);

    // 4. Create Registrations
    const dbEvents = await prisma.event.findMany();

    await prisma.registration.create({
        data: {
            userId: user1.id,
            eventId: dbEvents[0].id,
            status: 'REGISTERED',
        }
    });

    await prisma.registration.create({
        data: {
            userId: user2.id,
            eventId: dbEvents[0].id,
            status: 'REGISTERED',
        }
    });

    await prisma.registration.create({
        data: {
            userId: user2.id,
            eventId: dbEvents[1].id,
            status: 'REGISTERED',
        }
    });

    console.log('✅ Created registrations');
    console.log('✨ Seeding complete!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
