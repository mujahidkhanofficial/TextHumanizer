import api from '../lib/axios';
import type { User } from '../types';

export const authService = {
    async register(data: any) {
        const response = await api.post('/auth/register', data);
        return response.data;
    },

    async login(data: any) {
        const response = await api.post('/auth/login', data);
        return response.data;
    },

    async logout() {
        // In a real app with cookies, we might call an endpoint.
        // For JWT in localStorage, we just clear it client-side, 
        // but let's keep the method for consistency.
        localStorage.removeItem('token');
    },

    async getMe() {
        const response = await api.get<{ data: { user: User } }>('/auth/me');
        return response.data.data.user;
    },
};
