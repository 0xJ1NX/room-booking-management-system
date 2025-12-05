import { z } from 'zod';

/* Auth Schemas */
export const registerSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string().min(6),
        role: z.enum(['GUEST', 'OWNER']).optional(),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string(),
    }),
});

/* Room Schemas */
export const createRoomSchema = z.object({
    body: z.object({
        name: z.string().min(3),
        price: z.number().positive(),
        capacity: z.number().int().positive(),
    }),
});

export const updateRoomSchema = z.object({
    params: z.object({
        id: z.string().regex(/^\d+$/).transform(Number),
    }),
    body: z.object({
        name: z.string().min(3).optional(),
        price: z.number().positive().optional(),
        capacity: z.number().int().positive().optional(),
    }),
});

export const getRoomsSchema = z.object({
    query: z.object({
        minPrice: z.string().regex(/^\d+$/).transform(Number).optional(),
        maxPrice: z.string().regex(/^\d+$/).transform(Number).optional(),
        minCapacity: z.string().regex(/^\d+$/).transform(Number).optional(),
        startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
        endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    }),
});

/* Booking Schemas */
export const createBookingSchema = z.object({
    body: z.object({
        roomId: z.number().int().positive(),
        startDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        endDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    }),
});

export const updateBookingSchema = z.object({
    params: z.object({
        id: z.string().regex(/^\d+$/).transform(Number),
    }),
    body: z.object({
        status: z.enum(['CANCELLED']),
    }),
});
