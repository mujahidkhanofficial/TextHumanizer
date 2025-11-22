"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.login = exports.register = void 0;
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const zod_1 = require("zod");
const jwt_1 = require("../utils/jwt");
const errors_1 = require("../utils/errors");
const prisma = new client_1.PrismaClient();
const registerSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
    name: zod_1.z.string().optional(),
});
const loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string(),
});
const register = async (req, res, next) => {
    try {
        const { email, password, name } = registerSchema.parse(req.body);
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return next(new errors_1.AppError('Email already in use', 400));
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 12);
        const newUser = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
            },
        });
        const token = (0, jwt_1.signToken)(newUser.id);
        res.status(201).json({
            status: 'success',
            token,
            data: {
                user: {
                    id: newUser.id,
                    email: newUser.email,
                    name: newUser.name,
                },
            },
        });
    }
    catch (err) {
        if (err instanceof zod_1.z.ZodError) {
            return next(new errors_1.AppError(err.issues[0].message, 400));
        }
        next(err);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = loginSchema.parse(req.body);
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !(await bcrypt_1.default.compare(password, user.password))) {
            return next(new errors_1.AppError('Incorrect email or password', 401));
        }
        const token = (0, jwt_1.signToken)(user.id);
        res.status(200).json({
            status: 'success',
            token,
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                },
            },
        });
    }
    catch (err) {
        if (err instanceof zod_1.z.ZodError) {
            return next(new errors_1.AppError(err.issues[0].message, 400));
        }
        next(err);
    }
};
exports.login = login;
const getMe = async (req, res, next) => {
    // User is already attached to req.user by protect middleware
    res.status(200).json({
        status: 'success',
        data: {
            user: req.user,
        },
    });
};
exports.getMe = getMe;
