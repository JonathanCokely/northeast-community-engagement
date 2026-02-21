import { z } from 'zod';

// Event Validation Schema
export const eventSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title too long'),
    description: z.string().min(10, 'Description must be at least 10 characters').max(2000, 'Description too long'),
    date: z.string().datetime({ message: 'Invalid date format' }),
    location: z.string().min(3, 'Location must be at least 3 characters'),
    category: z.string().optional().nullable(),
    imageUrl: z.string().url('Invalid image URL').optional().nullable().or(z.string().regex(/^\/uploads\/.+/)),
    latitude: z.number().optional().nullable(),
    longitude: z.number().optional().nullable(),
});

// User Registration Schema
export const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

// Event Registration Schema (Joining an event)
export const joinEventSchema = z.object({
    eventId: z.string().cuid('Invalid event ID'),
});
