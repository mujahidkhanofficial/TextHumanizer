"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSession = exports.getSession = exports.getHistory = void 0;
const client_1 = require("@prisma/client");
const errors_1 = require("../utils/errors");
const prisma = new client_1.PrismaClient();
const getHistory = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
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
    }
    catch (err) {
        next(err);
    }
};
exports.getHistory = getHistory;
const getSession = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const session = await prisma.session.findUnique({
            where: { id },
        });
        if (!session) {
            return next(new errors_1.AppError('No session found with that ID', 404));
        }
        if (session.userId !== userId) {
            return next(new errors_1.AppError('You do not have permission to view this session', 403));
        }
        res.status(200).json({
            status: 'success',
            data: {
                session,
            },
        });
    }
    catch (err) {
        next(err);
    }
};
exports.getSession = getSession;
const deleteSession = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const session = await prisma.session.findUnique({
            where: { id },
        });
        if (!session) {
            return next(new errors_1.AppError('No session found with that ID', 404));
        }
        if (session.userId !== userId) {
            return next(new errors_1.AppError('You do not have permission to delete this session', 403));
        }
        await prisma.session.delete({
            where: { id },
        });
        res.status(204).json({
            status: 'success',
            data: null,
        });
    }
    catch (err) {
        next(err);
    }
};
exports.deleteSession = deleteSession;
