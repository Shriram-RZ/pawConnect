import api from '../lib/axios';
import { Reminder, ReminderFormData } from '../types';

export const reminderService = {
    // Create new reminder
    createReminder: async (data: ReminderFormData): Promise<Reminder> => {
        const response = await api.post<Reminder>('/reminders', data);
        return response.data;
    },

    // Get reminders for a pet
    getPetReminders: async (petId: number): Promise<Reminder[]> => {
        const response = await api.get<Reminder[]>(`/reminders/${petId}`);
        return response.data;
    },

    // Get all user reminders
    getAllUserReminders: async (): Promise<Reminder[]> => {
        const response = await api.get<Reminder[]>('/reminders/user/all');
        return response.data;
    },

    // Update reminder
    updateReminder: async (
        reminderId: number,
        data: Partial<ReminderFormData> & { is_completed?: boolean }
    ): Promise<Reminder> => {
        const response = await api.put<Reminder>(`/reminders/${reminderId}`, data);
        return response.data;
    },

    // Delete reminder
    deleteReminder: async (reminderId: number): Promise<void> => {
        await api.delete(`/reminders/${reminderId}`);
    },
};
