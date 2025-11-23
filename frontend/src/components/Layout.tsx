import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { History } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from './ui/Button';
import { HistorySidebar } from './Humanizer/HistorySidebar';
import { historyService } from '../services/history.service';
import type { Session } from '../types';

export interface LayoutContextType {
    selectedSession: Session | null;
    refreshHistory: () => void;
}

export default function Layout() {
    const { user, logout } = useAuth();
    const location = useLocation();

    // History State
    const [showHistory, setShowHistory] = useState(false);
    const [historySessions, setHistorySessions] = useState<Session[]>([]);
    const [isLoadingHistory, setIsLoadingHistory] = useState(false);
    const [selectedSession, setSelectedSession] = useState<Session | null>(null);

    const fetchHistory = async () => {
        setIsLoadingHistory(true);
        try {
            const data = await historyService.getHistory();
            setHistorySessions(data.sessions);
        } catch (error) {
            console.error('Failed to fetch history', error);
            toast.error('Failed to load history');
        } finally {
            setIsLoadingHistory(false);
        }
    };

    useEffect(() => {
        if (showHistory) {
            fetchHistory();
        }
    }, [showHistory]);

    const handleSelectSession = (session: Session) => {
        setSelectedSession(session);
        setShowHistory(false);
    };

    const handleDeleteSession = async (id: string) => {
        try {
            await historyService.deleteSession(id);
            setHistorySessions((prev) => prev.filter((s) => s.id !== id));
            toast.success('Session deleted');
        } catch (error) {
            toast.error('Failed to delete session');
        }
    };

    const refreshHistory = () => {
        if (showHistory) {
            fetchHistory();
        }
    };

    // Only show history button on dashboard for now, or globally?
    // Let's show it globally for authenticated users as per previous thought.
    const isDashboard = location.pathname === '/dashboard';

    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden">
            {/* History Sidebar */}
            <HistorySidebar
                sessions={historySessions}
                isLoading={isLoadingHistory}
                onSelectSession={handleSelectSession}
                onDeleteSession={handleDeleteSession}
                isOpen={showHistory}
                onClose={() => setShowHistory(false)}
            />

            {/* Header */}
            <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-500 flex items-center justify-center shadow-lg" style={{ boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)' }}>
                            <span className="text-white font-bold text-xl">AI</span>
                        </div>
                        <h1 className="text-2xl font-bold text-white tracking-wide text-neon">Text Humanizer</h1>
                    </div>

                    <div className="flex items-center space-x-4">
                        {isDashboard && (
                            <Button variant="ghost" size="sm" onClick={() => setShowHistory(true)} className="text-white/80 hover:text-white hover:bg-white/10">
                                <History className="w-4 h-4 mr-2" />
                                History
                            </Button>
                        )}
                        <div className="h-6 w-px bg-white/10 mx-2" />
                        <span className="text-sm text-white/60">Welcome, <span className="text-white font-medium">{user?.name}</span></span>
                        <Button variant="glass" size="sm" onClick={logout} className="ml-4">
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
                <Outlet context={{ selectedSession, refreshHistory } satisfies LayoutContextType} />
            </main>
        </div>
    );
}
