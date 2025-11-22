import React from 'react';
import { Label } from '../ui/Label';
import { Coffee, Briefcase, GraduationCap, Palette } from 'lucide-react';
import type { HumanizationSettings } from '../../types';

interface SettingsPanelProps {
    mode: 'casual' | 'professional' | 'academic' | 'creative';
    setMode: (mode: 'casual' | 'professional' | 'academic' | 'creative') => void;
    settings: HumanizationSettings;
    setSettings: (settings: HumanizationSettings) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
    mode,
    setMode,
    settings,
    setSettings,
}) => {
    const getModeIcon = (m: string) => {
        switch (m) {
            case 'casual': return <Coffee className="w-4 h-4 mb-1" />;
            case 'professional': return <Briefcase className="w-4 h-4 mb-1" />;
            case 'academic': return <GraduationCap className="w-4 h-4 mb-1" />;
            case 'creative': return <Palette className="w-4 h-4 mb-1" />;
            default: return null;
        }
    };

    const getModeDescription = (m: string) => {
        switch (m) {
            case 'casual': return "Natural, relaxed tone for everyday conversation.";
            case 'professional': return "Formal, polished style for business and reports.";
            case 'academic': return "Scholarly, structured language for research and essays.";
            case 'creative': return "Imaginative, expressive style for storytelling.";
            default: return "";
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <Label className="mb-3 block text-white/90 text-glow">Mode</Label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {['casual', 'professional', 'academic', 'creative'].map((m) => (
                        <div key={m} className="relative group">
                            <button
                                onClick={() => setMode(m as any)}
                                className={`w-full px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 flex flex-col items-center justify-center ${mode === m
                                    ? 'bg-white text-black shadow-lg shadow-white/20 scale-105'
                                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                {getModeIcon(m)}
                                {m.charAt(0).toUpperCase() + m.slice(1)}
                            </button>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-black/80 backdrop-blur-xl border border-white/10 text-white text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none w-48 text-center shadow-xl z-20 translate-y-2 group-hover:translate-y-0">
                                {getModeDescription(m)}
                                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black/80"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <div className="flex justify-between mb-4">
                    <Label className="text-sm font-medium text-white/90 text-glow">Humanness Level</Label>
                    <span className="text-sm font-bold text-white bg-white/10 px-3 py-1 rounded-full border border-white/10">
                        {settings.humannessLevel}/10
                    </span>
                </div>
                <input
                    type="range"
                    min="1"
                    max="10"
                    value={settings.humannessLevel}
                    onChange={(e) =>
                        setSettings({ ...settings, humannessLevel: parseInt(e.target.value) })
                    }
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white hover:accent-white/90 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                <div className="flex justify-between mt-2 text-xs text-white/40">
                    <span>More Robotic</span>
                    <span>More Human</span>
                </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group" onClick={() => setSettings({ ...settings, preserveTechnicalTerms: !settings.preserveTechnicalTerms })}>
                <input
                    type="checkbox"
                    id="technical"
                    checked={settings.preserveTechnicalTerms}
                    onChange={(e) =>
                        setSettings({ ...settings, preserveTechnicalTerms: e.target.checked })
                    }
                    className="h-5 w-5 rounded-md border-white/30 bg-white/10 text-white focus:ring-white/50 cursor-pointer transition-all duration-200 checked:bg-white checked:border-white"
                />
                <Label htmlFor="technical" className="cursor-pointer flex-1 text-sm text-white/80 font-medium group-hover:text-white transition-colors">
                    Preserve Technical Terms
                </Label>
            </div>
        </div>
    );
};
