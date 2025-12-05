import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middlewares/authMiddleware';

const prisma = new PrismaClient();

/* Get All Users (Admin) */
export const getAllUsers = async (req: AuthRequest, res: Response) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                role: true,
                createdAt: true,
                _count: {
                    select: { rooms: true, bookings: true },
                },
            },
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error });
    }
};

/* Get All Bookings (Admin) */
export const getAllBookings = async (req: AuthRequest, res: Response) => {
    try {
        const bookings = await prisma.booking.findMany({
            include: {
                guest: { select: { id: true, email: true } },
                room: { select: { id: true, name: true, ownerId: true } },
            },
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings', error });
    }
};

/* Get System Stats (Admin) */
export const getSystemStats = async (req: AuthRequest, res: Response) => {
    try {
        const totalUsers = await prisma.user.count();
        const totalRooms = await prisma.room.count();
        const totalBookings = await prisma.booking.count();
        const activeBookings = await prisma.booking.count({
            where: { status: 'CONFIRMED' }
        });

        res.json({
            totalUsers,
            totalRooms,
            totalBookings,
            activeBookings,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats', error });
    }
};
