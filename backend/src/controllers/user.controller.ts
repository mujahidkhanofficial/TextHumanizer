import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getUsage = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;

        let apiUsage = await prisma.apiUsage.findUnique({
            where: { userId },
        });

        if (!apiUsage) {
            apiUsage = await prisma.apiUsage.create({
                data: { userId },
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                usage: apiUsage,
            },
        });
    } catch (err) {
        next(err);
    }
};
