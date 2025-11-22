import React from 'react';
import { Label } from '../ui/Label';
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
    return (
        <div className="bg-white p-4 rounded-md shadow-sm border space-y-6">
            <div>
                <Label className="mb-2 block">Mode</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {['casual', 'professional', 'academic', 'creative'].map((m) => (
                        <button
                            key={m}
                            onClick={() => setMode(m as any)}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === m
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            {m.charAt(0).toUpperCase() + m.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <div className="flex justify-between mb-3">
                    <Label className="text-sm font-medium text-gray-700">Humanness Level</Label>
                    <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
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
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
                <div className="flex justify-between mt-1 text-xs text-gray-400">
                    <span>More Robotic</span>
                    <span>More Human</span>
                </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md border border-gray-100 hover:border-gray-200 transition-colors cursor-pointer" onClick={() => setSettings({ ...settings, preserveTechnicalTerms: !settings.preserveTechnicalTerms })}>
                <input
                    type="checkbox"
                    id="technical"
                    checked={settings.preserveTechnicalTerms}
                    onChange={(e) =>
                        setSettings({ ...settings, preserveTechnicalTerms: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <Label htmlFor="technical" className="cursor-pointer flex-1 text-sm text-gray-700 font-medium">
                    Preserve Technical Terms
                </Label>
            </div>
        </div>
    );
};
