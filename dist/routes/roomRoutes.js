"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const roomController_1 = require("../controllers/roomController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const validate_1 = require("../middlewares/validate");
const schemas_1 = require("../utils/schemas");
const router = (0, express_1.Router)();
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
router.get('/', (0, validate_1.validate)(schemas_1.getRoomsSchema), roomController_1.getRooms); // Browse rooms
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
router.post('/', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)([authMiddleware_1.Role.OWNER]), (0, validate_1.validate)(schemas_1.createRoomSchema), roomController_1.createRoom);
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
router.patch('/:id', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)([authMiddleware_1.Role.OWNER]), (0, validate_1.validate)(schemas_1.updateRoomSchema), roomController_1.updateRoom);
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
router.get('/', roomController_1.getRooms); // Browse rooms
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
router.post('/', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)([authMiddleware_1.Role.OWNER]), roomController_1.createRoom);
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
router.patch('/:id', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)([authMiddleware_1.Role.OWNER]), roomController_1.updateRoom);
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
router.get('/my-rooms', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)([authMiddleware_1.Role.OWNER]), roomController_1.getMyRooms);
exports.default = router;
