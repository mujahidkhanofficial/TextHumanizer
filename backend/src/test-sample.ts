import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';
dotenv.config({ path: path.join(__dirname, '../.env') });

import { detectAI, humanizeText } from './services/ai.service';

const runSampleTest = async () => {
    try {
        const sampleTextPath = path.join(__dirname, 'services/sampletext.txt');
        const sampleText = fs.readFileSync(sampleTextPath, 'utf-8');

        console.log('\n--- TEST: Humanizing sampletext.txt ---');
        console.log('Original Text Length:', sampleText.length);

        // 1. Initial Detection
        console.log('\n[1] Checking Original Text...');
        const initialDetection = await detectAI(sampleText);
        console.log(`Original Score: ${initialDetection.score} (${initialDetection.confidence})`);
        console.log('Indicators:', initialDetection.indicators);

        // 2. Humanize
        console.log('\n[2] Humanizing (Mode: Professional)...');
        // Using professional because it's a biography/history text, casual might be too slang-heavy.
        // But if professional fails, we might need a custom "storyteller" mode or just tweak professional.
        const result = await humanizeText(sampleText, 'professional', { humannessLevel: 10, preserveTechnicalTerms: true });

        console.log('\n[3] Result:');
        console.log('---------------------------------------------------');
        console.log(result.text);
        console.log('---------------------------------------------------');
        fs.writeFileSync(path.join(__dirname, 'sample-output.txt'), result.text);

        // 3. Final Detection
        console.log('\n[4] Checking Humanized Text...');
        const finalDetection = await detectAI(result.text);
        console.log(`Final Score: ${finalDetection.score} (${finalDetection.confidence})`);
        console.log('Indicators:', finalDetection.indicators);

    } catch (e: any) {
        console.error('Test Failed:', e.message);
    }
};

runSampleTest();
