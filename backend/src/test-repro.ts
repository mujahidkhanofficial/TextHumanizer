import * as dotenv from 'dotenv';
import * as path from 'path';
dotenv.config({ path: path.join(__dirname, '../.env') });

import { humanizeText } from './services/ai.service';

const runRepro = async () => {
    const aiText = "Artificial intelligence is a rapidly evolving field that holds immense potential for transforming various sectors of society. Furthermore, it is important to note that the integration of AI technologies can lead to significant efficiency gains. In conclusion, while challenges remain, the future of AI appears promising.";

    console.log('\n--- TEST: Optimized Humanization (Speed Check) ---');
    try {
        const start = Date.now();
        const result = await humanizeText(aiText, 'casual', { humannessLevel: 10, preserveTechnicalTerms: false });
        const end = Date.now();

        console.log(`Time Taken: ${(end - start) / 1000}s`);
        console.log('Humanized Text:', result.text.substring(0, 100) + '...');

        const output = `TIME: ${(end - start) / 1000}s\nTEXT: ${result.text}`;
        require('fs').writeFileSync('repro-result.txt', output);

    } catch (e: any) {
        console.error('Humanization Failed:', e.message);
    }
};

runRepro();
