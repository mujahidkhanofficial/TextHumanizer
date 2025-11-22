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
    if (!isOpen) return null;

    return (
        <div className="fixed inset-y-0 right-0 w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 flex flex-col border-l">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                <h2 className="font-semibold text-lg flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-indigo-600" />
                    History
                </h2>
                <Button variant="ghost" size="sm" onClick={onClose}>
                    <ChevronRight className="w-5 h-5" />
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {isLoading ? (
                    <div className="flex justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    </div>
                ) : sessions.length === 0 ? (
                    <div className="text-center text-gray-500 py-8">
                        No history found.
                    </div>
                ) : (
                    sessions.map((session) => (
                        <div
                            key={session.id}
                            className="border rounded-lg p-3 hover:bg-gray-50 transition-colors cursor-pointer group relative"
                            onClick={() => onSelectSession(session)}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-medium px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full capitalize">
                                    {session.mode}
                                </span>
                                <button
                                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDeleteSession(session.id);
                                    }}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                                {session.inputText}
                            </p>
                            <div className="text-xs text-gray-400">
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
