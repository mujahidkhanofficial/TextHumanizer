import { generatePrompt, HumanizationMode, HumanizationSettings } from '../utils/prompts';
import { AppError } from '../utils/errors';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;

interface AIResponse {
    text: string;
    provider: 'gemini' | 'groq';
}

const callGemini = async (prompt: string): Promise<string> => {
    if (!GEMINI_API_KEY) throw new Error('Gemini API key not found');

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    console.error('Calling Gemini API...');
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
        }),
    });

    console.error('Gemini response status:', response.status);

    if (!response.ok) {
        const errorData = await response.json();
        console.error('Gemini API Error Response:', JSON.stringify(errorData, null, 2));
        throw new Error(`Gemini API Error: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json() as any;
    console.error('Gemini response data:', JSON.stringify(data, null, 2));

    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        console.error('Invalid Gemini response structure');
        throw new Error('Invalid response from Gemini API');
    }

    return data.candidates[0].content.parts[0].text;
};

const callGroq = async (prompt: string): Promise<string> => {
    if (!GROQ_API_KEY) throw new Error('Groq API key not found');

    const url = 'https://api.groq.com/openai/v1/chat/completions';

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages: [{ role: 'user', content: prompt }],
        }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Groq API Error: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json() as any;
    return data.choices[0].message.content;
};

export const humanizeText = async (
    text: string,
    mode: HumanizationMode,
    settings: HumanizationSettings
): Promise<AIResponse> => {
    const prompt = generatePrompt(text, mode, settings);

    console.error('--- AI Service Debug ---');
    console.error('Gemini Key present:', !!process.env.GEMINI_API_KEY);
    console.error('Groq Key present:', !!process.env.GROQ_API_KEY);
    console.error('Prompt generated, length:', prompt.length);

    try {
        console.log('Attempting to use Gemini...');
        const result = await callGemini(prompt);
        console.log('Gemini success');
        return { text: result, provider: 'gemini' };
    } catch (geminiError: any) {
        console.error('Gemini failed:', geminiError.message);
        console.error('Full Gemini Error:', JSON.stringify(geminiError));

        try {
            console.log('Attempting to use Groq...');
            const result = await callGroq(prompt);
            console.log('Groq success');
            return { text: result, provider: 'groq' };
        } catch (groqError: any) {
            console.error('Groq also failed:', groqError.message);
            console.error('Full Groq Error:', JSON.stringify(groqError));
            throw new AppError('AI service unavailable. Please try again later.', 503);
        }
    }
};
