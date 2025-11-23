"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.humanize = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const ai_service_1 = require("../services/ai.service");
const errors_1 = require("../utils/errors");
const detection_service_1 = require("../services/detection.service");
const prisma = new client_1.PrismaClient();
const humanizeSchema = zod_1.z.object({
    text: zod_1.z.string().min(1).max(5000), // Max 5000 chars approx 1000 words
    mode: zod_1.z.enum(['casual', 'professional', 'academic', 'creative']),
    settings: zod_1.z.object({
        humannessLevel: zod_1.z.number().min(1).max(10),
        preserveTechnicalTerms: zod_1.z.boolean(),
        formalityLevel: zod_1.z.number().min(1).max(5).optional(),
    }),
});
const humanize = async (req, res, next) => {
    try {
        console.error('[HUMANIZE] Starting humanize request');
        const { text, mode, settings } = humanizeSchema.parse(req.body);
        const userId = req.user.id;
        console.error('[HUMANIZE] Request validated, userId:', userId);
        // Check API usage
        let apiUsage = await prisma.apiUsage.findUnique({ where: { userId } });
        if (!apiUsage) {
            apiUsage = await prisma.apiUsage.create({
                data: { userId },
            });
        }
        // Reset daily count if needed (simple logic: if lastReset is not today)
        const today = new Date();
        const lastReset = new Date(apiUsage.lastReset);
        if (lastReset.getDate() !== today.getDate() || lastReset.getMonth() !== today.getMonth()) {
            apiUsage = await prisma.apiUsage.update({
                where: { userId },
                data: { dailyCount: 0, lastReset: today },
            });
        }
        if (apiUsage.dailyCount >= 10) { // Free tier limit
            return next(new errors_1.AppError('Daily limit reached. Please upgrade or try again tomorrow.', 429));
        }
        console.error('[HUMANIZE] Analyzing input text...');
        // Calculate input score
        const inputAnalysis = await (0, detection_service_1.analyzeText)(text);
        console.error('[HUMANIZE] Input analysis complete, calling AI service...');
        // Call AI Service
        const result = await (0, ai_service_1.humanizeText)(text, mode, settings);
        console.error('[HUMANIZE] AI service returned result');
        // Calculate output score
        const outputAnalysis = await (0, detection_service_1.analyzeText)(result.text);
        // Save Session
        const session = await prisma.session.create({
            data: {
                userId,
                inputText: text,
                outputText: result.text,
                mode,
                settings: settings, // Prisma Json type
                inputScore: inputAnalysis.score,
                outputScore: outputAnalysis.score,
            },
        });
        // Update Usage
        await prisma.apiUsage.update({
            where: { userId },
            data: {
                dailyCount: { increment: 1 },
                totalCount: { increment: 1 },
            },
        });
        console.error('[HUMANIZE] Request completed successfully');
        res.status(200).json({
            status: 'success',
            data: {
                original: text,
                humanized: result.text,
                inputScore: inputAnalysis.score,
                outputScore: outputAnalysis.score,
                sessionId: session.id,
                provider: result.provider,
            },
        });
    }
    catch (err) {
        console.error('[HUMANIZE] Error occurred:', err.message);
        console.error('[HUMANIZE] Error stack:', err.stack);
        if (err instanceof zod_1.z.ZodError) {
            return next(new errors_1.AppError(err.issues[0].message, 400));
        }
        next(err);
    }
};
exports.humanize = humanize;
