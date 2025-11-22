"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = void 0;
const jwt_1 = require("../utils/jwt");
const client_1 = require("@prisma/client");
const errors_1 = require("../utils/errors");
const prisma = new client_1.PrismaClient();
const protect = async (req, res, next) => {
    try {
        console.error('[PROTECT] Middleware called');
        // 1) Getting token and check of it's there
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }
        if (!token) {
            console.error('[PROTECT] No token found');
            return next(new errors_1.AppError('You are not logged in! Please log in to get access.', 401));
        }
        console.error('[PROTECT] Token found, verifying...');
        // 2) Verification token
        const decoded = (0, jwt_1.verifyToken)(token);
        // 3) Check if user still exists
        const currentUser = await prisma.user.findUnique({
            where: { id: decoded.id },
        });
        if (!currentUser) {
            console.error('[PROTECT] User not found');
            return next(new errors_1.AppError('The user belonging to this token does no longer exist.', 401));
        }
        console.error('[PROTECT] User authenticated, granting access');
        // GRANT ACCESS TO PROTECTED ROUTE
        req.user = currentUser;
        next();
    }
    catch (err) {
        console.error('[PROTECT] Error:', err);
        next(new errors_1.AppError('Invalid token. Please log in again.', 401));
    }
};
exports.protect = protect;
