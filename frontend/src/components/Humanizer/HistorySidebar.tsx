import React from 'react';
import { Trash2, Clock, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import type { Session } from '../../types';

interface HistorySidebarProps {
    sessions: Session[];
    isLoading: boolean;
    onSelectSession: (session: Session) => void;
    onDeleteSession: (id: string) => void;
    isOpen: boolean;
    onClose: () => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
    sessions,
    isLoading,
    onSelectSession,
    onDeleteSession,
    isOpen,
    onClose,
}) => {
    return (
        <div
            className={`fixed top-20 bottom-0 right-0 w-80 glass-panel border-l border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out z-40 flex flex-col backdrop-blur-3xl bg-black/40 ${isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
        >
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="font-semibold text-lg flex items-center text-white text-glow">
                    <Clock className="w-5 h-5 mr-2 text-blue-400" />
                    History
                </h2>
                <Button variant="ghost" size="sm" onClick={onClose} className="text-white/60 hover:text-white hover:bg-white/10 rounded-full w-8 h-8 p-0">
                    <ChevronRight className="w-5 h-5" />
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {isLoading ? (
                    <div className="flex justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-2 border-white/20 border-t-white"></div>
                    </div>
                ) : sessions.length === 0 ? (
                    <div className="text-center text-white/40 py-8">
                        No history found.
                    </div>
                ) : (
                    sessions.map((session) => (
                        <div
                            key={session.id}
                            className="bg-white/5 border border-white/5 rounded-2xl p-4 hover:bg-white/10 transition-all duration-200 cursor-pointer group relative hover:border-white/20 hover:shadow-lg hover:shadow-black/20"
                            onClick={() => onSelectSession(session)}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-medium px-2 py-1 bg-blue-500/20 text-blue-200 rounded-full capitalize border border-blue-500/20">
                                    {session.mode}
                                </span>
                                <button
                                    className="text-white/40 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200 p-1 hover:bg-white/10 rounded-full"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDeleteSession(session.id);
                                    }}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-sm text-white/80 line-clamp-2 mb-3 font-light">
                                {session.inputText}
                            </p>
                            <div className="text-xs text-white/40 flex items-center">
                                <span className="w-1.5 h-1.5 rounded-full bg-white/20 mr-2"></span>
                                {new Date(session.createdAt).toLocaleDateString()} •{' '}
                                {new Date(session.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
