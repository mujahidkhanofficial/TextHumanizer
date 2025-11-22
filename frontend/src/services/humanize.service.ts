import api from '../lib/axios';
import type { HumanizeRequest, HumanizeResponse, DetectionResult } from '../types';

export const humanizeService = {
    async humanize(data: HumanizeRequest): Promise<HumanizeResponse> {
        const response = await api.post('/humanize', data);
        return response.data.data;
    },

    async detect(text: string): Promise<DetectionResult> {
        const response = await api.post('/detect', { text });
        return response.data.data;
    },
};
