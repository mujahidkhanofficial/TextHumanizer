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

export const analyzeText = (text: string): DetectionResult => {
    let score = 0;
    const indicators: string[] = [];
    const lowerText = text.toLowerCase();

    // 1. Check for common AI phrases
    let phraseCount = 0;
    AI_PHRASES.forEach((phrase) => {
        if (lowerText.includes(phrase)) {
            phraseCount++;
            if (!indicators.includes('Contains common AI phrases')) {
                indicators.push('Contains common AI phrases');
            }
        }
    });
    score += Math.min(phraseCount * 10, 40); // Max 40 points for phrases

    // 2. Check for sentence length uniformity (AI tends to be very uniform)
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
    if (sentences.length > 0) {
        const lengths = sentences.map((s) => s.trim().split(/\s+/).length);
        const avgLength = lengths.reduce((a, b) => a + b, 0) / lengths.length;
        const variance = lengths.reduce((a, b) => a + Math.pow(b - avgLength, 2), 0) / lengths.length;
        const stdDev = Math.sqrt(variance);

        // Low standard deviation means uniform sentence length -> likely AI
        if (stdDev < 5 && sentences.length > 3) {
            score += 20;
            indicators.push('Uniform sentence structure');
        }
    }

    // 3. Vocabulary diversity (Type-Token Ratio)
    const words = text.trim().split(/\s+/);
    if (words.length > 50) {
        const uniqueWords = new Set(words.map((w) => w.toLowerCase()));
        const ttr = uniqueWords.size / words.length;

        // AI often has high vocabulary diversity but sometimes repetitive structures.
        // This is a weak signal, but low TTR is definitely not AI (usually).
        // Let's say extremely high TTR might be suspicious in some contexts, but actually
        // AI tends to be "average".
        // Let's invert: if it's too perfect grammar-wise (hard to check with regex).

        // Instead, let's check for lack of "human" imperfections (informal words)
        // if not in academic mode.
        // For now, we'll stick to a base score.
    }

    // 4. Perplexity approximation (very rough)
    // Longer words average
    const avgWordLength = words.reduce((a, b) => a + b.length, 0) / words.length;
    if (avgWordLength > 6) {
        score += 10; // Slightly more formal/complex
    }

    // Base score adjustment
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
