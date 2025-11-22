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
                    <div className="h-6 w-32 bg-gray-200 rounded"></div>
                    <div className="flex space-x-2">
                        <div className="h-8 w-24 bg-gray-200 rounded"></div>
                        <div className="h-8 w-8 bg-gray-200 rounded"></div>
                    </div>
                </div>
                <div className="flex-1 border rounded-md bg-gray-50 p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 rounded w-4/5"></div>
                </div>
            </div>
        );
    }

    if (!humanizedText) {
        return (
            <div className="flex flex-col h-full space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium text-gray-400">Humanized Result</h3>
                </div>
                <div className="flex-1 flex items-center justify-center bg-gray-50/50 rounded-md border border-dashed border-gray-200">
                    <div className="text-center p-6">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50 text-indigo-500 mb-4">
                            <Check className="w-6 h-6" />
                        </div>
                        <p className="text-gray-500 font-medium">Ready to humanize</p>
                        <p className="text-sm text-gray-400 mt-1">Your transformed text will appear here</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Humanized Result</h3>
                <div className="flex space-x-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowDiff(!showDiff)}
                    >
                        {showDiff ? 'Hide Changes' : 'Show Changes'}
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                </div>
            </div>

            <div className="flex-1 border rounded-md overflow-hidden bg-white relative">
                {showDiff ? (
                    <div className="absolute inset-0 overflow-auto">
                        <ReactDiffViewer
                            oldValue={originalText}
                            newValue={humanizedText}
                            splitView={false}
                            hideLineNumbers={true}
                            showDiffOnly={false}
                        />
                    </div>
                ) : (
                    <textarea
                        className="w-full h-full p-4 resize-none focus:outline-none"
                        readOnly
                        value={humanizedText}
                    />
                )}
            </div>
        </div>
    );
};
