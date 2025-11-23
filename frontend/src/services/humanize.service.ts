import api from '../lib/axios';
import type { HumanizeRequest, HumanizeResponse } from '../types';

export const humanizeService = {
    async humanize(data: HumanizeRequest): Promise<HumanizeResponse> {
        const response = await api.post('/humanize', data);
        return response.data.data;
    },
};
