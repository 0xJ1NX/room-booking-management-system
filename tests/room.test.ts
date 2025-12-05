import request from 'supertest';
import app from '../src/app';
import { PrismaClient } from '@prisma/client';
import { generateToken } from '../src/utils/auth';

const prisma = new PrismaClient();
let ownerToken: string;
let guestToken: string;
let ownerId: number;

beforeAll(async () => {
    await prisma.booking.deleteMany();
    await prisma.room.deleteMany();
    await prisma.user.deleteMany();

    // Create Owner
    const owner = await prisma.user.create({
        data: { email: 'owner@test.com', password: 'hashedpassword', role: 'OWNER' },
    });
    ownerId = owner.id;
    ownerToken = generateToken(owner.id, 'OWNER');

    // Create Guest
    const guest = await prisma.user.create({
        data: { email: 'guest@test.com', password: 'hashedpassword', role: 'GUEST' },
    });
    guestToken = generateToken(guest.id, 'GUEST');
});

afterAll(async () => {
    await prisma.$disconnect();
});

describe('Room Endpoints', () => {
    it('should create a room as owner', async () => {
        const res = await request(app)
            .post('/api/v1/rooms')
            .set('Authorization', `Bearer ${ownerToken}`)
            .send({
                name: 'Deluxe Suite',
                price: 150.0,
                capacity: 2,
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body.name).toEqual('Deluxe Suite');
    });

    it('should fail creating room as guest', async () => {
        const res = await request(app)
            .post('/api/v1/rooms')
            .set('Authorization', `Bearer ${guestToken}`)
            .send({
                name: 'Basic Room',
                price: 50.0,
                capacity: 1,
            });
        expect(res.statusCode).toEqual(403);
    });

    it('should list rooms publicly', async () => {
        const res = await request(app).get('/api/v1/rooms');
        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBeGreaterThan(0);
    });
});
