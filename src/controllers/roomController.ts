import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest, Role } from '../middlewares/authMiddleware';

const prisma = new PrismaClient();

/* Create Room (Owner only) */
export const createRoom = async (req: AuthRequest, res: Response) => {
    try {
        const { name, price, capacity } = req.body;
        const ownerId = req.user?.userId;

        if (!name || !price || !capacity) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const room = await prisma.room.create({
            data: {
                name,
                price: parseFloat(price),
                capacity: parseInt(capacity),
                ownerId: ownerId!,
            },
        });

        res.status(201).json(room);
    } catch (error) {
        res.status(500).json({ message: 'Error creating room', error });
    }
};

/* Update Room (Owner only) */
export const updateRoom = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { name, price, capacity } = req.body;
        const ownerId = req.user?.userId;

        const room = await prisma.room.findUnique({ where: { id: parseInt(id) } });

        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        if (room.ownerId !== ownerId) {
            return res.status(403).json({ message: 'Not authorized to update this room' });
        }

        const updatedRoom = await prisma.room.update({
            where: { id: parseInt(id) },
            data: {
                name: name || undefined,
                price: price ? parseFloat(price) : undefined,
                capacity: capacity ? parseInt(capacity) : undefined,
            },
        });

        res.json(updatedRoom);
    } catch (error) {
        res.status(500).json({ message: 'Error updating room', error });
    }
};

/* Get Owner's Rooms */
export const getMyRooms = async (req: AuthRequest, res: Response) => {
    try {
        const ownerId = req.user?.userId;
        const rooms = await prisma.room.findMany({ where: { ownerId } });
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching rooms', error });
    }
};

/* Browse Rooms (Guests) - with filters */
export const getRooms = async (req: AuthRequest, res: Response) => {
    try {
        const { minPrice, maxPrice, minCapacity, startDate, endDate } = req.query;

        const where: any = {};

        if (minPrice || maxPrice) {
            where.price = {
                gte: minPrice ? parseFloat(minPrice as string) : undefined,
                lte: maxPrice ? parseFloat(maxPrice as string) : undefined,
            };
        }

        if (minCapacity) {
            where.capacity = {
                gte: parseInt(minCapacity as string),
            };
        }

        // Date range filtering implies checking availability, which relates to Bookings.
        // Requirement: "Display only rooms available within a selected date range"
        // We need to exclude rooms that have overlapping bookings.
        if (startDate && endDate) {
            const start = new Date(startDate as string);
            const end = new Date(endDate as string);

            // Find rooms that have NO bookings overlapping with range
            // An overlap exists if booking.start < end AND booking.end > start

            where.bookings = {
                none: {
                    OR: [
                        {
                            startDate: { lt: end },
                            endDate: { gt: start }
                        }
                    ],
                    status: 'CONFIRMED' // Assuming only CONFIRMED bookings block availability, or maybe PENDING too? Requirement says "Prevent overlapping bookings". Safest is to check all active bookings. But let's verify logic.
                    // Status: PENDING, CONFIRMED. CANCELLED doesn't block.
                }
            }

            // Since we are using strings for status:
            where.bookings = {
                none: {
                    AND: [
                        {
                            status: { in: ['PENDING', 'CONFIRMED'] }
                        },
                        {
                            startDate: { lt: end },
                            endDate: { gt: start }
                        }
                    ]
                }
            }
        }

        const rooms = await prisma.room.findMany({ where });
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching rooms', error });
    }
};
