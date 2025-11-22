"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.humanizeText = void 0;
const prompts_1 = require("../utils/prompts");
const errors_1 = require("../utils/errors");
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const callGemini = async (prompt) => {
    if (!GEMINI_API_KEY)
        throw new Error('Gemini API key not found');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`;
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
    const data = await response.json();
    console.error('Gemini response data:', JSON.stringify(data, null, 2));
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        console.error('Invalid Gemini response structure');
        throw new Error('Invalid response from Gemini API');
    }
    return data.candidates[0].content.parts[0].text;
};
const callGroq = async (prompt) => {
    if (!GROQ_API_KEY)
        throw new Error('Groq API key not found');
    const url = 'https://api.groq.com/openai/v1/chat/completions';
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
            model: 'llama3-70b-8192', // Using a strong model on Groq
            messages: [{ role: 'user', content: prompt }],
        }),
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Groq API Error: ${JSON.stringify(errorData)}`);
    }
    const data = await response.json();
    return data.choices[0].message.content;
};
const humanizeText = async (text, mode, settings) => {
    const prompt = (0, prompts_1.generatePrompt)(text, mode, settings);
    console.error('--- AI Service Debug ---');
    console.error('Gemini Key present:', !!process.env.GEMINI_API_KEY);
    console.error('Groq Key present:', !!process.env.GROQ_API_KEY);
    console.error('Prompt generated, length:', prompt.length);
    try {
        console.log('Attempting to use Gemini...');
        const result = await callGemini(prompt);
        console.log('Gemini success');
        return { text: result, provider: 'gemini' };
    }
    catch (geminiError) {
        console.error('Gemini failed:', geminiError.message);
        console.error('Full Gemini Error:', JSON.stringify(geminiError));
        try {
            console.log('Attempting to use Groq...');
            const result = await callGroq(prompt);
            console.log('Groq success');
            return { text: result, provider: 'groq' };
        }
        catch (groqError) {
            console.error('Groq also failed:', groqError.message);
            console.error('Full Groq Error:', JSON.stringify(groqError));
            throw new errors_1.AppError('AI service unavailable. Please try again later.', 503);
        }
    }
};
exports.humanizeText = humanizeText;
