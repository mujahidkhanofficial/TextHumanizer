import React, { useState } from 'react';
import ReactDiffViewer from 'react-diff-viewer-continued';
import { Button } from '../ui/Button';
import { Copy, Check } from 'lucide-react';

interface OutputSectionProps {
    originalText: string;
    humanizedText: string;
    isLoading: boolean;
}

export const OutputSection: React.FC<OutputSectionProps> = ({
    originalText,
    humanizedText,
    isLoading,
}) => {
    const [showDiff, setShowDiff] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(humanizedText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (isLoading) {
        return (
            <div className="flex flex-col h-full space-y-4 animate-pulse">
                <div className="flex justify-between items-center">
                    <div className="h-6 w-32 bg-white/10 rounded-full"></div>
                    <div className="flex space-x-2">
                        <div className="h-8 w-24 bg-white/10 rounded-full"></div>
                        <div className="h-8 w-8 bg-white/10 rounded-full"></div>
                    </div>
                </div>
                <div className="flex-1 border border-white/10 rounded-2xl bg-white/5 p-6 space-y-4">
                    <div className="h-4 bg-white/10 rounded w-3/4"></div>
                    <div className="h-4 bg-white/10 rounded w-full"></div>
                    <div className="h-4 bg-white/10 rounded w-5/6"></div>
                    <div className="h-4 bg-white/10 rounded w-4/5"></div>
                </div>
            </div>
        );
    }

    if (!humanizedText) {
        return (
            <div className="flex flex-col h-full space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium text-white/40">Humanized Result</h3>
                </div>
                <div className="flex-1 flex items-center justify-center bg-white/5 rounded-2xl border border-dashed border-white/10">
                    <div className="text-center p-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 text-white/30 mb-4 border border-white/10">
                            <Check className="w-8 h-8" />
                        </div>
                        <p className="text-white/60 font-medium text-lg">Ready to humanize</p>
                        <p className="text-sm text-white/30 mt-2">Your transformed text will appear here</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-white/90 text-glow">Humanized Result</h3>
                <div className="flex space-x-2">
                    <Button
                        variant="glass"
                        size="sm"
                        onClick={() => setShowDiff(!showDiff)}
                        className="text-white hover:bg-white/20"
                    >
                        {showDiff ? 'Hide Changes' : 'Show Changes'}
                    </Button>
                    <Button variant="glass" size="sm" onClick={handleCopy} className="text-white hover:bg-white/20">
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                </div>
            </div>

            <div className="flex-1 border border-white/10 rounded-2xl overflow-hidden bg-white/5 relative">
                {showDiff ? (
                    <div className="absolute inset-0 overflow-auto custom-scrollbar">
                        <ReactDiffViewer
                            oldValue={originalText}
                            newValue={humanizedText}
                            splitView={false}
                            hideLineNumbers={true}
                            showDiffOnly={false}
                            styles={{
                                variables: {
                                    dark: {
                                        diffViewerBackground: 'transparent',
                                        diffViewerColor: '#fff',
                                        addedBackground: 'rgba(74, 222, 128, 0.2)',
                                        addedColor: '#fff',
                                        removedBackground: 'rgba(248, 113, 113, 0.2)',
                                        removedColor: '#fff',
                                        wordAddedBackground: 'rgba(74, 222, 128, 0.4)',
                                        wordRemovedBackground: 'rgba(248, 113, 113, 0.4)',
                                    }
                                }
                            }}
                            useDarkTheme={true}
                        />
                    </div>
                ) : (
                    <textarea
                        className="w-full h-full p-6 resize-none focus:outline-none bg-transparent text-white font-mono text-sm leading-relaxed custom-scrollbar"
                        readOnly
                        value={humanizedText}
                    />
                )}
            </div>
        </div>
    );
};
