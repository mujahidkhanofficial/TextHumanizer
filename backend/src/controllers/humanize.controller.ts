import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { humanizeText } from '../services/ai.service';
import { AppError } from '../utils/errors';
import { HumanizationMode } from '../utils/prompts';
import { analyzeText } from '../services/detection.service';

const prisma = new PrismaClient();

const humanizeSchema = z.object({
    text: z.string().min(1).max(5000), // Max 5000 chars approx 1000 words
    mode: z.enum(['casual', 'professional', 'academic', 'creative']),
    settings: z.object({
        humannessLevel: z.number().min(1).max(10),
        preserveTechnicalTerms: z.boolean(),
        formalityLevel: z.number().min(1).max(5).optional(),
    }),
});

export const humanize = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.error('[HUMANIZE] Starting humanize request');
        const { text, mode, settings } = humanizeSchema.parse(req.body);
        const userId = (req as any).user.id;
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
            return next(new AppError('Daily limit reached. Please upgrade or try again tomorrow.', 429));
        }

        console.error('[HUMANIZE] Analyzing input text...');
        // Calculate input score
        const inputAnalysis = await analyzeText(text);
        console.error('[HUMANIZE] Input analysis complete, calling AI service...');

        // Call AI Service
        const result = await humanizeText(text, mode as HumanizationMode, settings);
        console.error('[HUMANIZE] AI service returned result');

        // Calculate output score
        const outputAnalysis = await analyzeText(result.text);

        // Save Session
        const session = await prisma.session.create({
            data: {
                userId,
                inputText: text,
                outputText: result.text,
                mode,
                settings: settings as any, // Prisma Json type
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
    } catch (err: any) {
        console.error('[HUMANIZE] Error occurred:', err.message);
        console.error('[HUMANIZE] Error stack:', err.stack);
        if (err instanceof z.ZodError) {
            return next(new AppError(err.issues[0].message, 400));
        }
        next(err);
    }
};
