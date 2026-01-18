import api from '../lib/axios';
import { AISuggestion } from '../types';

export const aiService = {
    // Get AI suggestions for a pet
    getPetSuggestions: async (petId: number): Promise<AISuggestion[]> => {
        const response = await api.get<AISuggestion[]>(`/ai/suggestions/${petId}`);
        return response.data;
    },

    // Get suggestions for all my pets
    getMySuggestions: async (): Promise<AISuggestion[]> => {
        const response = await api.get<AISuggestion[]>('/ai/my-suggestions');
        return response.data;
    },

    // Mark suggestion as read
    markAsRead: async (suggestionId: number): Promise<void> => {
        await api.put(`/ai/suggestions/${suggestionId}/read`);
    },
};
