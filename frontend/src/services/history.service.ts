import api from '../lib/axios';
import type { Session } from '../types';

export const historyService = {
    async getHistory(page = 1, limit = 10): Promise<{ sessions: Session[]; total: number; totalPages: number }> {
        const response = await api.get(`/history?page=${page}&limit=${limit}`);
        return response.data;
    },

    async deleteSession(id: string): Promise<void> {
        await api.delete(`/history/${id}`);
    },
};
