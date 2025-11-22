export type HumanizationMode = 'casual' | 'professional' | 'academic' | 'creative';

export interface HumanizationSettings {
    humannessLevel: number; // 1-10
    preserveTechnicalTerms: boolean;
    formalityLevel?: number; // 1-5
}

const SYSTEM_PROMPT = `You are an expert AI text humanizer. Your goal is to rewrite AI-generated text to make it sound completely natural, human-like, and undetectable by AI detectors, while preserving the original meaning.`;

const MODES: Record<HumanizationMode, string> = {
    casual: `Write in a relaxed, conversational tone. Use contractions, idioms, and natural phrasing. Imagine you are texting a friend or writing a blog post.`,
    professional: `Write in a clear, concise, and professional tone. Avoid jargon where possible, but maintain a business-appropriate standard.`,
    academic: `Write in a scholarly, formal tone. Use precise vocabulary and complex sentence structures appropriate for academic research.`,
    creative: `Write in an expressive, engaging, and varied style. Use vivid imagery and unique sentence structures.`,
};

export const generatePrompt = (text: string, mode: HumanizationMode, settings: HumanizationSettings): string => {
    const modeInstruction = MODES[mode];
    const humannessInstruction = `Target humanness level: ${settings.humannessLevel}/10. ${settings.humannessLevel > 8
            ? 'Make it extremely natural, with varied sentence lengths and occasional imperfections typical of human writing.'
            : 'Make it natural but polished.'
        }`;
    const technicalInstruction = settings.preserveTechnicalTerms
        ? 'Strictly preserve all technical terms and proper nouns.'
        : 'You may simplify technical terms if it improves flow, but keep key concepts.';

    return `${SYSTEM_PROMPT}

${modeInstruction}
${humannessInstruction}
${technicalInstruction}

Original Text:
"${text}"

Rewritten Text:`;
};
