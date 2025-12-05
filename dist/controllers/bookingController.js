"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyBookings = exports.cancelBooking = exports.createBooking = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
/* Create Booking */
const createBooking = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { roomId, startDate, endDate } = req.body;
        const guestId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
        if (!roomId || !startDate || !endDate) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const start = new Date(startDate);
        const end = new Date(endDate);
        if (start >= end) {
            return res.status(400).json({ message: 'Invalid date range' });
        }
        // Check availability
        const overlappingBooking = yield prisma.booking.findFirst({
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
        const booking = yield prisma.booking.create({
            data: {
                guestId: guestId,
                roomId: parseInt(roomId),
                startDate: start,
                endDate: end,
                status: 'CONFIRMED', // Auto-confirm for simplicity as per requirements implies "Make a booking"
            },
        });
        res.status(201).json(booking);
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating booking', error });
    }
});
exports.createBooking = createBooking;
/* Cancel Booking (Guest) */
const cancelBooking = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { id } = req.params;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
        const booking = yield prisma.booking.findUnique({ where: { id: parseInt(id) } });
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        if (booking.guestId !== userId) {
            return res.status(403).json({ message: 'Not authorized to cancel this booking' });
        }
        const updatedBooking = yield prisma.booking.update({
            where: { id: parseInt(id) },
            data: { status: 'CANCELLED' },
        });
        res.json(updatedBooking);
    }
    catch (error) {
        res.status(500).json({ message: 'Error cancelling booking', error });
    }
});
exports.cancelBooking = cancelBooking;
/* Get Guest Bookings */
const getMyBookings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
        const bookings = yield prisma.booking.findMany({
            where: { guestId: userId },
            include: { room: true }
        });
        res.json(bookings);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching bookings', error });
    }
});
exports.getMyBookings = getMyBookings;
