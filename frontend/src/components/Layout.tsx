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
            {/* Background Elements */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/30 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/30 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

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
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <span className="text-white font-bold text-lg">AI</span>
                        </div>
                        <h1 className="text-xl font-bold text-white tracking-wide text-glow">Text Humanizer</h1>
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
