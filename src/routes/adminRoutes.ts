import { Router } from 'express';
import { getAllUsers, getAllBookings, getSystemStats } from '../controllers/adminController';
import { authenticate, authorize, Role } from '../middlewares/authMiddleware';

const router = Router();

// All routes require ADMIN role
router.use(authenticate, authorize([Role.ADMIN]));

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users (Admin)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all users
 */
router.get('/users', getAllUsers);

/**
 * @swagger
 * /api/admin/bookings:
 *   get:
 *     summary: Get all bookings (Admin)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all bookings
 */
router.get('/bookings', getAllBookings);

/**
 * @swagger
 * /api/admin/stats:
 *   get:
 *     summary: Get system stats (Admin)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: System statistics
 */
router.get('/stats', getSystemStats);

export default router;
