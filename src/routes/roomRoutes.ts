import { Router } from 'express';
import { createRoom, updateRoom, getMyRooms, getRooms } from '../controllers/roomController';
import { authenticate, authorize, Role } from '../middlewares/authMiddleware';
import { validate } from '../middlewares/validate';
import { createRoomSchema, updateRoomSchema, getRoomsSchema } from '../utils/schemas';

const router = Router();

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     summary: Browse rooms (Public)
 *     tags: [Rooms]
 *     parameters:
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: minCapacity
 *         schema:
 *           type: integer
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: List of available rooms
 */
router.get('/', validate(getRoomsSchema), getRooms); // Browse rooms

/**
 * @swagger
 * /api/rooms:
 *   post:
 *     summary: Create a new room (Owner only)
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               capacity:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Room created
 *       403:
 *         description: Access denied
 */
router.post('/', authenticate, authorize([Role.OWNER]), validate(createRoomSchema), createRoom);

/**
 * @swagger
 * /api/rooms/{id}:
 *   patch:
 *     summary: Update a room (Owner only)
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               capacity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Room updated
 */
router.patch('/:id', authenticate, authorize([Role.OWNER]), validate(updateRoomSchema), updateRoom);

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     summary: Browse rooms (Public)
 *     tags: [Rooms]
 *     parameters:
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: minCapacity
 *         schema:
 *           type: integer
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: List of available rooms
 */
router.get('/', getRooms); // Browse rooms

/**
 * @swagger
 * /api/rooms:
 *   post:
 *     summary: Create a new room (Owner only)
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               capacity:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Room created
 *       403:
 *         description: Access denied
 */
router.post('/', authenticate, authorize([Role.OWNER]), createRoom);

/**
 * @swagger
 * /api/rooms/{id}:
 *   patch:
 *     summary: Update a room (Owner only)
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               capacity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Room updated
 */
router.patch('/:id', authenticate, authorize([Role.OWNER]), updateRoom);

/**
 * @swagger
 * /api/rooms/my-rooms:
 *   get:
 *     summary: Get Owner's rooms and bookings
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of owner's rooms
 */
router.get('/my-rooms', authenticate, authorize([Role.OWNER]), getMyRooms);

export default router;
