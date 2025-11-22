import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../utils/errors';

const prisma = new PrismaClient();

export const getHistory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const skip = (page - 1) * limit;

        const [sessions, total] = await Promise.all([
            prisma.session.findMany({
                where: { userId },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            prisma.session.count({ where: { userId } }),
        ]);

        res.status(200).json({
            status: 'success',
            results: sessions.length,
            total,
            page,
            totalPages: Math.ceil(total / limit),
            data: {
                sessions,
            },
        });
    } catch (err) {
        next(err);
    }
};

export const getSession = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const session = await prisma.session.findUnique({
            where: { id },
        });

        if (!session) {
            return next(new AppError('No session found with that ID', 404));
        }

        if (session.userId !== userId) {
            return next(new AppError('You do not have permission to view this session', 403));
        }

        res.status(200).json({
            status: 'success',
            data: {
                session,
            },
        });
    } catch (err) {
        next(err);
    }
};

export const deleteSession = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const session = await prisma.session.findUnique({
            where: { id },
        });

        if (!session) {
            return next(new AppError('No session found with that ID', 404));
        }

        if (session.userId !== userId) {
            return next(new AppError('You do not have permission to delete this session', 403));
        }

        await prisma.session.delete({
            where: { id },
        });

        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (err) {
        next(err);
    }
};
