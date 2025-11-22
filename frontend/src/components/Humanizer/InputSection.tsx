import React from 'react';
import { Button } from '../ui/Button';
import { ScanSearch } from 'lucide-react';
import type { DetectionResult } from '../../types';

interface InputSectionProps {
    text: string;
    setText: (text: string) => void;
    onDetect: () => void;
    isDetecting: boolean;
    detectionResult: DetectionResult | null;
}

export const InputSection: React.FC<InputSectionProps> = ({
    text,
    setText,
    onDetect,
    isDetecting,
    detectionResult,
}) => {
    const wordCount = text.trim().split(/\s+/).filter((w) => w.length > 0).length;

    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-white/90 text-glow">Input Text</h3>
                <div className="text-sm text-white/50 bg-white/5 px-3 py-1 rounded-full border border-white/10">{wordCount} words</div>
            </div>
            <textarea
                className="flex-1 w-full p-6 bg-white/5 border border-white/10 rounded-2xl resize-none focus:outline-none focus:bg-white/10 focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all duration-300 ease-in-out font-mono text-sm leading-relaxed text-white placeholder:text-white/30 custom-scrollbar"
                placeholder="Paste your AI-generated text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <div className="flex justify-between items-center">
                <Button
                    variant="glass"
                    onClick={onDetect}
                    disabled={!text || isDetecting}
                    className="text-white hover:bg-white/20"
                >
                    {isDetecting ? 'Checking...' : (
                        <>
                            <ScanSearch className="w-4 h-4 mr-2" />
                            Check AI Score
                        </>
                    )}
                </Button>
                {detectionResult && (
                    <div className="flex items-center space-x-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                        <span className="text-sm font-medium text-white/80">AI Score:</span>
                        <span
                            className={`text-lg font-bold ${detectionResult.score > 50 ? 'text-red-400' : 'text-green-400'
                                }`}
                        >
                            {detectionResult.score}%
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};
