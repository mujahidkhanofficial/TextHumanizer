import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { toast } from 'sonner';
import { InputSection } from '../components/Humanizer/InputSection';
import { OutputSection } from '../components/Humanizer/OutputSection';
import { SettingsPanel } from '../components/Humanizer/SettingsPanel';
import { humanizeService } from '../services/humanize.service';
import type { HumanizationSettings, DetectionResult } from '../types';
import { Button } from '../components/ui/Button';
import type { LayoutContextType } from '../components/Layout';

export default function Dashboard() {
    const { selectedSession, refreshHistory } = useOutletContext<LayoutContextType>();

    const [text, setText] = useState('');
    const [humanizedText, setHumanizedText] = useState('');
    const [mode, setMode] = useState<'casual' | 'professional' | 'academic' | 'creative'>('professional');
    const [settings, setSettings] = useState<HumanizationSettings>({
        humannessLevel: 5,
        preserveTechnicalTerms: true,
    });
    const [isHumanizing, setIsHumanizing] = useState(false);
    const [isDetecting, setIsDetecting] = useState(false);
    const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);

    // Load session from history when selected
    useEffect(() => {
        if (selectedSession) {
            setText(selectedSession.inputText);
            setHumanizedText(selectedSession.outputText);
            setMode(selectedSession.mode);
            setSettings(selectedSession.settings);
            if (selectedSession.inputScore !== undefined) {
                setDetectionResult({
                    score: selectedSession.inputScore,
                    confidence: 'medium',
                    indicators: [],
                });
            }
        }
    }, [selectedSession]);

    const handleHumanize = async () => {
        if (!text) return;
        setIsHumanizing(true);
        try {
            const result = await humanizeService.humanize({
                text,
                mode,
                settings,
            });
            setHumanizedText(result.humanized);
            if (result.inputScore !== undefined) {
                setDetectionResult({
                    score: result.inputScore,
                    confidence: 'medium', // Simplified for now
                    indicators: [],
                });
            }
            toast.success('Text humanized successfully!');
            refreshHistory();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to humanize text');
        } finally {
            setIsHumanizing(false);
        }
    };

    const handleDetect = async () => {
        if (!text) return;
        setIsDetecting(true);
        try {
            const result = await humanizeService.detect(text);
            setDetectionResult(result);
            toast.success('Detection complete');
        } catch (err) {
            console.error('Detection failed', err);
            toast.error('Failed to detect AI content');
        } finally {
            setIsDetecting(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Settings */}
            <SettingsPanel
                mode={mode}
                setMode={setMode}
                settings={settings}
                setSettings={setSettings}
            />

            {/* Editor Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
                <div className="bg-white p-4 rounded-lg shadow-sm border flex flex-col">
                    <InputSection
                        text={text}
                        setText={setText}
                        onDetect={handleDetect}
                        isDetecting={isDetecting}
                        detectionResult={detectionResult}
                    />
                    <div className="mt-4">
                        <Button
                            className="w-full"
                            size="lg"
                            onClick={handleHumanize}
                            disabled={!text || isHumanizing}
                        >
                            {isHumanizing ? 'Humanizing...' : 'Humanize Text'}
                        </Button>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm border flex flex-col">
                    <OutputSection
                        originalText={text}
                        humanizedText={humanizedText}
                        isLoading={isHumanizing}
                    />
                </div>
            </div>
        </div>
    );
}
