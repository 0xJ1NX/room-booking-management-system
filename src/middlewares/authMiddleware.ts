import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/auth';

/* Extend Request interface to include user data */
export interface AuthRequest extends Request {
    user?: {
        userId: number;
        role: string;
    };
}

/* Metadata for user roles */
export enum Role {
    ADMIN = 'ADMIN',
    OWNER = 'OWNER',
    GUEST = 'GUEST',
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ message: 'Authentication required' });
    }

    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

export const authorize = (roles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Access denied' });
        }
        next();
    };
};
