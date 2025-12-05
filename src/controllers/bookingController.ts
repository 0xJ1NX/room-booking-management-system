import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middlewares/authMiddleware';

const prisma = new PrismaClient();

/* Create Booking */
export const createBooking = async (req: AuthRequest, res: Response) => {
    try {
        const { roomId, startDate, endDate } = req.body;
        const guestId = req.user?.userId;

        if (!roomId || !startDate || !endDate) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (start >= end) {
            return res.status(400).json({ message: 'Invalid date range' });
        }

        // Check availability
        const overlappingBooking = await prisma.booking.findFirst({
            where: {
                roomId: parseInt(roomId),
                status: { in: ['PENDING', 'CONFIRMED'] },
                startDate: { lt: end },
                endDate: { gt: start },
            },
        });

        if (overlappingBooking) {
            return res.status(409).json({ message: 'Room is already booked for these dates' });
        }

        const booking = await prisma.booking.create({
            data: {
                guestId: guestId!,
                roomId: parseInt(roomId),
                startDate: start,
                endDate: end,
                status: 'CONFIRMED', // Auto-confirm for simplicity as per requirements implies "Make a booking"
            },
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: 'Error creating booking', error });
    }
};

/* Update Booking (Cancel / Modify) */
export const updateBooking = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const userId = req.user?.userId;

        const booking = await prisma.booking.findUnique({ where: { id: parseInt(id) } });

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Authorization: Only owner of the booking can cancel (or Admin in future)
        if (booking.guestId !== userId) {
            return res.status(403).json({ message: 'Not authorized to update this booking' });
        }

        // Simple state machine for now: Only allow cancelling if PENDING or CONFIRMED
        if (status === 'CANCELLED') {
            if (booking.status === 'CANCELLED') {
                return res.status(400).json({ message: 'Booking is already cancelled' });
            }
        } else {
            return res.status(400).json({ message: 'Only CANCELLED status update is allowed' });
        }

        const updatedBooking = await prisma.booking.update({
            where: { id: parseInt(id) },
            data: { status },
        });

        res.json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: 'Error updating booking', error });
    }
};

/* Get Guest Bookings */
export const getMyBookings = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        const bookings = await prisma.booking.findMany({
            where: { guestId: userId },
            include: { room: true }
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings', error });
    }
}
