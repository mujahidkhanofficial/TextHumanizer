import * as dotenv from 'dotenv';
import * as path from 'path';

// Load env vars explicitly
const envPath = path.join(__dirname, '../.env');
console.log('Loading .env from:', envPath);
dotenv.config({ path: envPath });

const GROQ_API_KEY = process.env.GROQ_API_KEY;

console.log('Checking GROQ_API_KEY...');
if (!GROQ_API_KEY) {
    console.error('ERROR: GROQ_API_KEY is missing in process.env');
    process.exit(1);
} else {
    console.log('SUCCESS: GROQ_API_KEY is present (starts with:', GROQ_API_KEY.substring(0, 4) + '...)');
}

const testGroq = async () => {
    console.log('Attempting to call Groq API...');
    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                messages: [{ role: 'user', content: 'Say "Hello World"' }],
                model: 'llama-3.3-70b-versatile',
                temperature: 0
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Call Failed!');
            console.error('Status:', response.status);
            console.error('Body:', errorText);
            return;
        }

        const data = await response.json() as any;
        console.log('API Call Successful!');
        console.log('Response:', data.choices[0].message.content);

    } catch (error: any) {
        console.error('Network/Script Error:', error.message);
    }
};

testGroq();
