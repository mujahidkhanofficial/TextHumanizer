import { HumanizationMode, HumanizationSettings } from '../utils/prompts';
import { AppError } from '../utils/errors';
import * as fs from 'fs';
import * as path from 'path';

const GROQ_API_KEY = process.env.GROQ_API_KEY;

const logFile = path.join(process.cwd(), 'backend-debug.log');
const log = (msg: string) => {
    const timestamp = new Date().toISOString();
    try {
        fs.appendFileSync(logFile, `[${timestamp}] ${msg}\n`);
    } catch (e) {
        console.error('Failed to write to log file:', e);
    }
    console.log(msg);
};

interface AIResponse {
    text: string;
    provider: 'groq';
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const callGroq = async (prompt: string, model: string = 'llama-3.1-8b-instant', temperature: number = 0.7): Promise<string> => {
    if (!GROQ_API_KEY) throw new Error('Groq API key not found');

    const maxRetries = 10;
    let attempt = 0;

    while (attempt < maxRetries) {
        try {
            log(`Calling Groq API (${model}, temp=${temperature}, attempt=${attempt + 1})...`);
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    messages: [{ role: 'user', content: prompt }],
                    model: model,
                    temperature: temperature
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();

                // Handle Rate Limiting (429)
                if (response.status === 429) {
                    const retryAfter = response.headers.get('retry-after');
                    const waitTime = retryAfter ? parseInt(retryAfter) * 1000 : 5000 * Math.pow(2, attempt); // Exponential backoff
                    log(`Groq Rate Limit hit. Waiting ${waitTime}ms before retry...`);
                    await sleep(waitTime);
                    attempt++;
                    continue;
                }

                log(`Groq API Error Response: ${JSON.stringify(errorData, null, 2)}`);
                throw new Error(`Groq API Error: ${JSON.stringify(errorData)}`);
            }

            const data = await response.json() as any;
            return data.choices[0].message.content;

        } catch (error: any) {
            // If it's a network error or something retryable that wasn't caught above
            log(`Groq Call Failed (Attempt ${attempt + 1}): ${error.message}`);

            if (attempt < maxRetries - 1) {
                const waitTime = 5000 * Math.pow(2, attempt);
                await sleep(waitTime);
                attempt++;
            } else {
                throw error;
            }
        }
    }

    throw new Error('Groq API failed after max retries');
};

export const humanizeText = async (
    text: string,
    mode: HumanizationMode,
    settings: HumanizationSettings
): Promise<AIResponse> => {
    // Base instruction based on mode
    let baseInstruction = '';
    switch (mode) {
        case 'casual':
            baseInstruction = 'You are a "Ghostwriter" specializing in authentic, human-sounding text. Your goal is to rewrite content so it sounds like it was written by a real person, not an AI. Use natural phrasing, contractions, and occasional colloquialisms. Avoid being overly polite or neutral.';
            break;
        case 'professional':
            baseInstruction = 'You are a passionate biographer and storyteller. Rewrite this text to be deeply engaging and slightly opinionated. Avoid the neutral "textbook" tone. Use evocative language, rhetorical questions, and vary the pacing. It should sound like a human expert sharing a compelling story, not a factual summary.';
            break;
        case 'academic':
            baseInstruction = 'You are a research scholar. Rewrite this text with intellectual depth. Use precise terminology but vary your sentence structure to avoid a robotic cadence. Ensure arguments are nuanced and well-reasoned.';
            break;
        case 'creative':
            baseInstruction = 'You are a novelist. Rewrite this text with vivid imagery and emotional resonance. Break all the rules of standard AI writing. Use sentence fragments, rhetorical questions, and unexpected metaphors.';
            break;
    }

    const prompt = `
    ${baseInstruction}

    **OBJECTIVE**: Rewrite the text to bypass AI detection (Turnitin, GPTZero) while maintaining the original meaning.

    **STRICT RULES:**
    1.  **NO AI CLICHES**: Banned words: "Moreover", "Furthermore", "In conclusion", "It is important to note", "Delve", "Tapestry", "Symphony".
    2.  **VARY STRUCTURE**: Mix very short sentences (2-5 words) with longer, complex ones.
    3.  **ADD IMPERFECTIONS**: Use contractions (don't, can't), start sentences with "And" or "But".
    4.  **NATURAL TONE**: Avoid forced slang. Sound like a real person, not a caricature.
    5.  **Humanness**: ${settings.humannessLevel}/10.
    6.  **PRESERVE MEANING**: Do not change the core facts or arguments.
    7.  **AGGRESSIVE HUMANIZATION**: Break up the chronological flow. Add subjective commentary. Use em dashes (-) and parentheses for asides.

    **Original Text:**
    "${text}"

    **Output:**
    Return ONLY the rewritten text.
    `;

    try {
        log(`[HUMANIZE] Starting single-pass humanization (Mode: ${mode})...`);
        const resultText = await callGroq(prompt);
        return { text: resultText, provider: 'groq' };
    } catch (error: any) {
        log(`[HUMANIZE] Fatal Error: ${error.message}`);
        if (error.response) {
            log(`[HUMANIZE] API Error Data: ${JSON.stringify(error.response.data)}`);
        }
        throw new AppError('AI service unavailable: ' + error.message, 503);
    }
};
