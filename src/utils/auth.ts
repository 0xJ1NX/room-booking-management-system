import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

/* Generate JWT Token */
export const generateToken = (userId: number, role: string) => {
    return jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: '1d' });
};

/* Verify JWT Token */
export const verifyToken = (token: string) => {
    return jwt.verify(token, JWT_SECRET) as { userId: number; role: string };
};

/* Hash Password */
export const hashPassword = async (password: string) => {
    return await bcrypt.hash(password, 10);
};

/* Compare Password */
export const comparePassword = async (password: string, hash: string) => {
    return await bcrypt.compare(password, hash);
};
