import { Router } from 'express';
import { createBooking, updateBooking, getMyBookings } from '../controllers/bookingController';
import { authenticate } from '../middlewares/authMiddleware';
import { validate } from '../middlewares/validate';
import { createBookingSchema, updateBookingSchema } from '../utils/schemas';

const router = Router();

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
router.post('/', authenticate, validate(createBookingSchema), createBooking);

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
router.patch('/:id', authenticate, validate(updateBookingSchema), updateBooking);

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
router.get('/my-bookings', authenticate, getMyBookings);

export default router;
