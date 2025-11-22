"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsage = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getUsage = async (req, res, next) => {
    try {
        const userId = req.user.id;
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
    }
    catch (err) {
        next(err);
    }
};
exports.getUsage = getUsage;
