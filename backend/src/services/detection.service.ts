interface DetectionResult {
    score: number; // 0-100, where 100 is highly likely AI
    confidence: 'low' | 'medium' | 'high';
    indicators: string[];
}

const AI_PHRASES = [
    'it is important to note',
    'in conclusion',
    'delve into',
    'comprehensive overview',
    'significant role',
    'various aspects',
    'in summary',
    'furthermore',
    'moreover',
    'consequently',
    'it is worth mentioning',
    'a testament to',
    'underscores the importance',
    'landscape of',
    'realm of',
];

import { detectAI } from './ai.service';

export const analyzeText = async (text: string): Promise<DetectionResult> => {
    // 1. Try AI Detection first (most accurate)
    try {
        const aiResult = await detectAI(text);
        return {
            score: aiResult.score,
            confidence: aiResult.confidence,
            indicators: aiResult.indicators
        };
    } catch (error) {
        console.warn('AI Detection failed, falling back to heuristics:', error);
    }

    // 2. Fallback to Heuristics
    let score = 0;
    const indicators: string[] = [];
    const lowerText = text.toLowerCase();

    // Check for common AI phrases
    let phraseCount = 0;
    AI_PHRASES.forEach((phrase) => {
        if (lowerText.includes(phrase)) {
            phraseCount++;
            if (!indicators.includes('Contains common AI phrases')) {
                indicators.push('Contains common AI phrases');
            }
        }
    });
    score += Math.min(phraseCount * 10, 40);

    // Check for sentence length uniformity
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
    if (sentences.length > 0) {
        const lengths = sentences.map((s) => s.trim().split(/\s+/).length);
        const avgLength = lengths.reduce((a, b) => a + b, 0) / lengths.length;
        const variance = lengths.reduce((a, b) => a + Math.pow(b - avgLength, 2), 0) / lengths.length;
        const stdDev = Math.sqrt(variance);

        if (stdDev < 5 && sentences.length > 3) {
            score += 20;
            indicators.push('Uniform sentence structure');
        }
    }

    // Vocabulary diversity check (simplified)
    const words = text.trim().split(/\s+/);
    const avgWordLength = words.reduce((a, b) => a + b.length, 0) / words.length;
    if (avgWordLength > 6) {
        score += 10;
    }

    score = Math.min(Math.max(score, 0), 100);

    let confidence: 'low' | 'medium' | 'high' = 'low';
    if (phraseCount > 3) confidence = 'high';
    else if (phraseCount > 1) confidence = 'medium';

    return {
        score,
        confidence,
        indicators,
    };
};
