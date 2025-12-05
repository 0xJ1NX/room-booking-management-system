"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bookingController_1 = require("../controllers/bookingController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const validate_1 = require("../middlewares/validate");
const schemas_1 = require("../utils/schemas");
const router = (0, express_1.Router)();
/**
 * @swagger
 * /api/bookings:
 *   post:
 *     summary: Create a booking (Guest)
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomId:
 *                 type: integer
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Booking created
 *       409:
 *         description: Room overlap / unavailable
 */
router.post('/', authMiddleware_1.authenticate, (0, validate_1.validate)(schemas_1.createBookingSchema), bookingController_1.createBooking);
/**
 * @swagger
 * /api/bookings/{id}:
 *   patch:
 *     summary: Update a booking (e.g. Cancel)
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [CANCELLED]
 *     responses:
 *       200:
 *         description: Booking updated
 */
router.patch('/:id', authMiddleware_1.authenticate, (0, validate_1.validate)(schemas_1.updateBookingSchema), bookingController_1.updateBooking);
/**
 * @swagger
 * /api/bookings:
 *   post:
 *     summary: Create a booking (Guest)
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomId:
 *                 type: integer
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Booking created
 *       409:
 *         description: Room overlap / unavailable
 */
router.post('/', authMiddleware_1.authenticate, bookingController_1.createBooking);
/**
 * @swagger
 * /api/bookings/{id}/cancel:
 *   patch:
 *     summary: Cancel a booking (Guest)
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking cancelled
 */
router.patch('/:id/cancel', authMiddleware_1.authenticate, cancelBooking);
/**
 * @swagger
 * /api/bookings/my-bookings:
 *   get:
 *     summary: Get Guest's bookings
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's bookings
 */
router.get('/my-bookings', authMiddleware_1.authenticate, bookingController_1.getMyBookings);
exports.default = router;
