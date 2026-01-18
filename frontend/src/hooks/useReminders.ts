import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reminderService } from '../services/reminderService';
import { Reminder, ReminderFormData } from '../types';
import toast from 'react-hot-toast';

export const useReminders = () => {
    const queryClient = useQueryClient();

    // Get all user reminders
    const { data: reminders, isLoading } = useQuery<Reminder[]>({
        queryKey: ['reminders'],
        queryFn: reminderService.getAllUserReminders,
    });

    // Create reminder mutation
    const createReminderMutation = useMutation({
        mutationFn: (data: ReminderFormData) => reminderService.createReminder(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            toast.success('Reminder created successfully!');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to create reminder');
        },
    });

    // Update reminder mutation
    const updateReminderMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<ReminderFormData> & { is_completed?: boolean } }) =>
            reminderService.updateReminder(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            toast.success('Reminder updated!');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to update reminder');
        },
    });

    // Delete reminder mutation
    const deleteReminderMutation = useMutation({
        mutationFn: (id: number) => reminderService.deleteReminder(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            toast.success('Reminder deleted!');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to delete reminder');
        },
    });

    return {
        reminders,
        isLoading,
        createReminder: createReminderMutation.mutate,
        updateReminder: updateReminderMutation.mutate,
        deleteReminder: deleteReminderMutation.mutate,
        isCreating: createReminderMutation.isPending,
        isUpdating: updateReminderMutation.isPending,
        isDeleting: deleteReminderMutation.isPending,
    };
};
