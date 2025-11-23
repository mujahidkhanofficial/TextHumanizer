interface DetectionResult {
    score: number; // 0-100, where 100 is highly likely AI
    confidence: 'low' | 'medium' | 'high';
    indicators: string[];
}

export const analyzeText = async (text: string): Promise<DetectionResult> => {
    // AI Scoring functionality removed for performance
    return {
        score: 0,
        confidence: 'low',
        indicators: []
    };
};
