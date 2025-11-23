import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
dotenv.config();

import { detectAI, humanizeText } from './services/ai.service';

const logFile = path.join(process.cwd(), 'debug_output.txt');
const log = (message: string) => {
    fs.appendFileSync(logFile, message + '\n');
    console.log(message);
};

// Clear previous log
fs.writeFileSync(logFile, '');

const runTests = async () => {
    log('--- Starting AI Service Debug Tests ---');
    log(`CWD: ${process.cwd()}`);
    log(`Gemini Key: ${process.env.GEMINI_API_KEY ? 'Present' : 'Missing'}`);
    log(`Groq Key: ${process.env.GROQ_API_KEY ? 'Present' : 'Missing'}`);

    const sampleText = "Artificial intelligence is a rapidly evolving field that holds immense potential for transforming various sectors of society. Furthermore, it is important to note that the integration of AI technologies can lead to significant efficiency gains. In conclusion, while challenges remain, the future of AI appears promising.";

    log('\n1. Testing Detection Consistency (3 runs)...');

    const scores: number[] = [];
    for (let i = 1; i <= 3; i++) {
        try {
            log(`\nRun ${i}: Detecting...`);
            const result = await detectAI(sampleText);
            log(`Score: ${result.score}`);
            scores.push(result.score);
        } catch (error: any) {
            log(`Run ${i} Failed: ${error.message}`);
        }
    }

    log('\n--- Consistency Check ---');
    log(`Scores: ${scores.join(', ')}`);

    const allSame = scores.every(s => s === scores[0]);
    if (allSame) {
        log('SUCCESS: Scores are identical.');
    } else {
        log('WARNING: Scores vary. Consistency check failed.');
    }

    log('\n4. Testing Rate Limit Handling (Rapid Requests)...');
    try {
        const promises = [];
        for (let i = 0; i < 5; i++) {
            promises.push(detectAI("Short test text to trigger rate limit " + i));
        }
        await Promise.all(promises);
        log('SUCCESS: All rapid requests completed (Retries worked).');
    } catch (e: any) {
        log(`Rate Limit Test Failed: ${e.message}`);
    }
};

runTests();
