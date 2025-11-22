import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../utils/errors';

const prisma = new PrismaClient();

export interface AuthRequest extends Request {
    user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        console.error('[PROTECT] Middleware called');
        // 1) Getting token and check of it's there
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            console.error('[PROTECT] No token found');
            return next(new AppError('You are not logged in! Please log in to get access.', 401));
        }

        console.error('[PROTECT] Token found, verifying...');
        // 2) Verification token
        const decoded = verifyToken(token);

        // 3) Check if user still exists
        const currentUser = await prisma.user.findUnique({
            where: { id: decoded.id },
        });

        if (!currentUser) {
            console.error('[PROTECT] User not found');
            return next(new AppError('The user belonging to this token does no longer exist.', 401));
        }

        console.error('[PROTECT] User authenticated, granting access');
        // GRANT ACCESS TO PROTECTED ROUTE
        req.user = currentUser;
        next();
    } catch (err) {
        console.error('[PROTECT] Error:', err);
        next(new AppError('Invalid token. Please log in again.', 401));
    }
};
