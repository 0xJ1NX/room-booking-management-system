"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBookingSchema = exports.createBookingSchema = exports.getRoomsSchema = exports.updateRoomSchema = exports.createRoomSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
/* Auth Schemas */
exports.registerSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email(),
        password: zod_1.z.string().min(6),
        role: zod_1.z.enum(['GUEST', 'OWNER']).optional(),
    }),
});
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email(),
        password: zod_1.z.string(),
    }),
});
/* Room Schemas */
exports.createRoomSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(3),
        price: zod_1.z.number().positive(),
        capacity: zod_1.z.number().int().positive(),
    }),
});
exports.updateRoomSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().regex(/^\d+$/).transform(Number),
    }),
    body: zod_1.z.object({
        name: zod_1.z.string().min(3).optional(),
        price: zod_1.z.number().positive().optional(),
        capacity: zod_1.z.number().int().positive().optional(),
    }),
});
exports.getRoomsSchema = zod_1.z.object({
    query: zod_1.z.object({
        minPrice: zod_1.z.string().regex(/^\d+$/).transform(Number).optional(),
        maxPrice: zod_1.z.string().regex(/^\d+$/).transform(Number).optional(),
        minCapacity: zod_1.z.string().regex(/^\d+$/).transform(Number).optional(),
        startDate: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
        endDate: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    }),
});
/* Booking Schemas */
exports.createBookingSchema = zod_1.z.object({
    body: zod_1.z.object({
        roomId: zod_1.z.number().int().positive(),
        startDate: zod_1.z.string().datetime().or(zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        endDate: zod_1.z.string().datetime().or(zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    }),
});
exports.updateBookingSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().regex(/^\d+$/).transform(Number),
    }),
    body: zod_1.z.object({
        status: zod_1.z.enum(['CANCELLED']),
    }),
});
