import request from 'supertest';
import app from '../src/app';
import { PrismaClient } from '@prisma/client';
import { generateToken } from '../src/utils/auth';

const prisma = new PrismaClient();
let guestToken: string;
let roomId: number;
let guestId: number;

beforeAll(async () => {
    await prisma.booking.deleteMany();
    await prisma.room.deleteMany();
    await prisma.user.deleteMany();

    // Create Owner and Room
    const owner = await prisma.user.create({
        data: { email: 'owner_bk@test.com', password: 'pass', role: 'OWNER' },
    });
    const room = await prisma.room.create({
        data: { name: 'Booking Room', price: 100, capacity: 2, ownerId: owner.id },
    });
    roomId = room.id;

    // Create Guest
    const guest = await prisma.user.create({
        data: { email: 'guest_bk@test.com', password: 'pass', role: 'GUEST' },
    });
    guestId = guest.id;
    guestToken = generateToken(guest.id, 'GUEST');
});

afterAll(async () => {
    await prisma.$disconnect();
});

describe('Booking Endpoints', () => {
    let bookingId: number;

    it('should create a booking', async () => {
        const res = await request(app)
            .post('/api/v1/bookings')
            .set('Authorization', `Bearer ${guestToken}`)
            .send({
                roomId,
                startDate: '2023-12-01',
                endDate: '2023-12-05',
            });
        expect(res.statusCode).toEqual(201);
        bookingId = res.body.id;
    });

    it('should prevent overlapping booking', async () => {
        const res = await request(app)
            .post('/api/v1/bookings')
            .set('Authorization', `Bearer ${guestToken}`)
            .send({
                roomId,
                startDate: '2023-12-03', // Overlaps
                endDate: '2023-12-07',
            });
        expect(res.statusCode).toEqual(409);
    });

    it('should cancel a booking (update status)', async () => {
        const res = await request(app)
            .patch(`/api/v1/bookings/${bookingId}`)
            .set('Authorization', `Bearer ${guestToken}`)
            .send({
                status: 'CANCELLED'
            });
        expect(res.statusCode).toEqual(200);
        expect(res.body.status).toEqual('CANCELLED');
    });
});
