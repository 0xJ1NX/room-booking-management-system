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
exports.getRooms = exports.getMyRooms = exports.updateRoom = exports.createRoom = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
/* Create Room (Owner only) */
const createRoom = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { name, price, capacity } = req.body;
        const ownerId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
        if (!name || !price || !capacity) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const room = yield prisma.room.create({
            data: {
                name,
                price: parseFloat(price),
                capacity: parseInt(capacity),
                ownerId: ownerId,
            },
        });
        res.status(201).json(room);
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating room', error });
    }
});
exports.createRoom = createRoom;
/* Update Room (Owner only) */
const updateRoom = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { id } = req.params;
        const { name, price, capacity } = req.body;
        const ownerId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
        const room = yield prisma.room.findUnique({ where: { id: parseInt(id) } });
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }
        if (room.ownerId !== ownerId) {
            return res.status(403).json({ message: 'Not authorized to update this room' });
        }
        const updatedRoom = yield prisma.room.update({
            where: { id: parseInt(id) },
            data: {
                name: name || undefined,
                price: price ? parseFloat(price) : undefined,
                capacity: capacity ? parseInt(capacity) : undefined,
            },
        });
        res.json(updatedRoom);
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating room', error });
    }
});
exports.updateRoom = updateRoom;
/* Get Owner's Rooms */
const getMyRooms = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const ownerId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
        const rooms = yield prisma.room.findMany({ where: { ownerId } });
        res.json(rooms);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching rooms', error });
    }
});
exports.getMyRooms = getMyRooms;
/* Browse Rooms (Guests) - with filters */
const getRooms = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { minPrice, maxPrice, minCapacity, startDate, endDate } = req.query;
        const where = {};
        if (minPrice || maxPrice) {
            where.price = {
                gte: minPrice ? parseFloat(minPrice) : undefined,
                lte: maxPrice ? parseFloat(maxPrice) : undefined,
            };
        }
        if (minCapacity) {
            where.capacity = {
                gte: parseInt(minCapacity),
            };
        }
        // Date range filtering implies checking availability, which relates to Bookings.
        // Requirement: "Display only rooms available within a selected date range"
        // We need to exclude rooms that have overlapping bookings.
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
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
            };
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
            };
        }
        const rooms = yield prisma.room.findMany({ where });
        res.json(rooms);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching rooms', error });
    }
});
exports.getRooms = getRooms;
