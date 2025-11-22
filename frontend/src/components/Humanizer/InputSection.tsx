import React from 'react';
import { Button } from '../ui/Button';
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
                <h3 className="text-lg font-medium">Input Text</h3>
                <div className="text-sm text-gray-500">{wordCount} words</div>
            </div>
            <textarea
                className="flex-1 w-full p-4 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 ease-in-out shadow-sm hover:border-gray-400 font-mono text-sm leading-relaxed"
                placeholder="Paste your AI-generated text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <div className="flex justify-between items-center">
                <Button
                    variant="outline"
                    onClick={onDetect}
                    disabled={!text || isDetecting}
                >
                    {isDetecting ? 'Checking...' : 'Check AI Score'}
                </Button>
                {detectionResult && (
                    <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">AI Score:</span>
                        <span
                            className={`text-lg font-bold ${detectionResult.score > 50 ? 'text-red-500' : 'text-green-500'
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
