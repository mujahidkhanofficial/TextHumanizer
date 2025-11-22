export interface User {
    id: string;
    email: string;
    name?: string;
}

export interface Session {
    id: string;
    userId: string;
    inputText: string;
    outputText: string;
    mode: 'casual' | 'professional' | 'academic' | 'creative';
    settings: HumanizationSettings;
    inputScore?: number;
    outputScore?: number;
    createdAt: string;
}

export interface HumanizationSettings {
    humannessLevel: number;
    preserveTechnicalTerms: boolean;
    formalityLevel?: number;
}

export interface HumanizeRequest {
    text: string;
    mode: 'casual' | 'professional' | 'academic' | 'creative';
    settings: HumanizationSettings;
}

export interface HumanizeResponse {
    original: string;
    humanized: string;
    inputScore?: number;
    outputScore?: number;
    sessionId: string;
    provider: 'gemini' | 'groq';
}

export interface DetectionResult {
    score: number;
    confidence: 'low' | 'medium' | 'high';
    indicators: string[];
}

export interface ApiUsage {
    dailyCount: number;
    totalCount: number;
    lastReset: string;
}
