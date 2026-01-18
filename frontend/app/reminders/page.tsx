'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useReminders } from '@/hooks/useReminders';
import { usePets } from '@/hooks/usePets';
import { useAuth } from '@/hooks/useAuth';
import { ReminderType } from '@/types';
import { format, isPast, isToday, isTomorrow, parseISO } from 'date-fns';

export default function RemindersPage() {
    const { user } = useAuth();
    const { reminders, isLoading, updateReminder, deleteReminder } = useReminders();
    const { pets } = usePets(user?.id);
    const [showAddModal, setShowAddModal] = useState(false);

    const groupedReminders = {
        overdue: reminders?.filter(r => !r.is_completed && isPast(parseISO(r.reminder_date)) && !isToday(parseISO(r.reminder_date))) || [],
        today: reminders?.filter(r => !r.is_completed && isToday(parseISO(r.reminder_date))) || [],
        tomorrow: reminders?.filter(r => !r.is_completed && isTomorrow(parseISO(r.reminder_date))) || [],
        upcoming: reminders?.filter(r => !r.is_completed && !isPast(parseISO(r.reminder_date)) && !isToday(parseISO(r.reminder_date)) && !isTomorrow(parseISO(r.reminder_date))) || [],
        completed: reminders?.filter(r => r.is_completed) || [],
    };

    const handleToggleComplete = (id: number, isCompleted: boolean) => {
        updateReminder({ id, data: { is_completed: !isCompleted } });
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                                ⏰ Reminders
                            </h1>
                            <p className="text-darkTeal/70">Never miss important pet care tasks</p>
                        </div>
                        <button onClick={() => setShowAddModal(true)} className="btn-primary">
                            + Add Reminder
                        </button>
                    </div>

                    {isLoading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="card animate-pulse">
                                    <div className="bg-gray-200 h-6 rounded mb-2"></div>
                                    <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* Overdue */}
                            {groupedReminders.overdue.length > 0 && (
                                <div>
                                    <h2 className="text-xl font-poppins font-semibold text-red-600 mb-4">
                                        ⚠️ Overdue ({groupedReminders.overdue.length})
                                    </h2>
                                    <div className="space-y-3">
                                        {groupedReminders.overdue.map((reminder) => (
                                            <ReminderCard
                                                key={reminder.id}
                                                reminder={reminder}
                                                pets={pets}
                                                onToggle={handleToggleComplete}
                                                onDelete={deleteReminder}
                                                variant="overdue"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Today */}
                            {groupedReminders.today.length > 0 && (
                                <div>
                                    <h2 className="text-xl font-poppins font-semibold text-warmOrange mb-4">
                                        📅 Today ({groupedReminders.today.length})
                                    </h2>
                                    <div className="space-y-3">
                                        {groupedReminders.today.map((reminder) => (
                                            <ReminderCard
                                                key={reminder.id}
                                                reminder={reminder}
                                                pets={pets}
                                                onToggle={handleToggleComplete}
                                                onDelete={deleteReminder}
                                                variant="today"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Tomorrow */}
                            {groupedReminders.tomorrow.length > 0 && (
                                <div>
                                    <h2 className="text-xl font-poppins font-semibold text-darkTeal mb-4">
                                        📆 Tomorrow ({groupedReminders.tomorrow.length})
                                    </h2>
                                    <div className="space-y-3">
                                        {groupedReminders.tomorrow.map((reminder) => (
                                            <ReminderCard
                                                key={reminder.id}
                                                reminder={reminder}
                                                pets={pets}
                                                onToggle={handleToggleComplete}
                                                onDelete={deleteReminder}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Upcoming */}
                            {groupedReminders.upcoming.length > 0 && (
                                <div>
                                    <h2 className="text-xl font-poppins font-semibold text-darkTeal mb-4">
                                        📋 Upcoming ({groupedReminders.upcoming.length})
                                    </h2>
                                    <div className="space-y-3">
                                        {groupedReminders.upcoming.map((reminder) => (
                                            <ReminderCard
                                                key={reminder.id}
                                                reminder={reminder}
                                                pets={pets}
                                                onToggle={handleToggleComplete}
                                                onDelete={deleteReminder}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Completed */}
                            {groupedReminders.completed.length > 0 && (
                                <div>
                                    <h2 className="text-xl font-poppins font-semibold text-green-600 mb-4">
                                        ✅ Completed ({groupedReminders.completed.length})
                                    </h2>
                                    <div className="space-y-3">
                                        {groupedReminders.completed.map((reminder) => (
                                            <ReminderCard
                                                key={reminder.id}
                                                reminder={reminder}
                                                pets={pets}
                                                onToggle={handleToggleComplete}
                                                onDelete={deleteReminder}
                                                variant="completed"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Empty State */}
                            {reminders && reminders.length === 0 && (
                                <div className="card text-center py-16">
                                    <div className="text-8xl mb-4">⏰</div>
                                    <h3 className="text-2xl font-poppins font-semibold text-darkTeal mb-2">
                                        No reminders yet
                                    </h3>
                                    <p className="text-darkTeal/70 mb-6">
                                        Create your first reminder to stay on top of pet care
                                    </p>
                                    <button onClick={() => setShowAddModal(true)} className="btn-primary inline-block">
                                        Add Your First Reminder
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {showAddModal && <AddReminderModal pets={pets} onClose={() => setShowAddModal(false)} />}
        </ProtectedRoute>
    );
}

function ReminderCard({ reminder, pets, onToggle, onDelete, variant = 'default' }: any) {
    const pet = pets?.find((p: any) => p.id === reminder.pet_id);
    const typeIcons: Record<ReminderType, string> = {
        vaccination: '💉',
        checkup: '🏥',
        medication: '💊',
        grooming: '✂️',
        other: '📝',
    };

    return (
        <div className={`card ${variant === 'completed' ? 'opacity-60' : ''}`}>
            <div className="flex items-start gap-4">
                <input
                    type="checkbox"
                    checked={reminder.is_completed}
                    onChange={() => onToggle(reminder.id, reminder.is_completed)}
                    className="mt-1 w-5 h-5 rounded border-2 border-warmOrange text-warmOrange focus:ring-warmOrange"
                />

                <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                        <div>
                            <h3 className={`text-lg font-poppins font-semibold ${reminder.is_completed ? 'line-through text-darkTeal/50' : 'text-darkTeal'}`}>
                                {typeIcons[reminder.reminder_type as ReminderType]} {reminder.title}
                            </h3>
                            {pet && (
                                <p className="text-sm text-darkTeal/60">For {pet.name}</p>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-medium ${variant === 'overdue' ? 'text-red-600' :
                                variant === 'today' ? 'text-warmOrange' :
                                    variant === 'completed' ? 'text-green-600' :
                                        'text-darkTeal/70'
                                }`}>
                                {format(parseISO(reminder.reminder_date), 'MMM dd, yyyy')}
                            </span>
                            <button
                                onClick={() => onDelete(reminder.id)}
                                className="text-red-500 hover:text-red-700 text-sm"
                            >
                                🗑️
                            </button>
                        </div>
                    </div>
                    {reminder.description && (
                        <p className="text-sm text-darkTeal/70">{reminder.description}</p>
                    )}
                </div>
            </div>
        </div>
    );
}

function AddReminderModal({ pets, onClose }: any) {
    const { createReminder, isCreating } = useReminders();
    const [formData, setFormData] = useState({
        pet_id: '',
        reminder_type: 'other' as ReminderType,
        title: '',
        description: '',
        reminder_date: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createReminder({
            ...formData,
            pet_id: formData.pet_id ? Number(formData.pet_id) : undefined,
            description: formData.description || undefined,
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 animate-slide-up">
                <h2 className="text-2xl font-poppins font-bold text-darkTeal mb-4">
                    Add Reminder
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label">Pet (Optional)</label>
                        <select
                            value={formData.pet_id}
                            onChange={(e) => setFormData({ ...formData, pet_id: e.target.value })}
                            className="input-field"
                        >
                            <option value="">General reminder</option>
                            {pets?.map((pet: any) => (
                                <option key={pet.id} value={pet.id}>
                                    {pet.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="label">Type *</label>
                        <select
                            required
                            value={formData.reminder_type}
                            onChange={(e) => setFormData({ ...formData, reminder_type: e.target.value as ReminderType })}
                            className="input-field"
                        >
                            <option value="vaccination">💉 Vaccination</option>
                            <option value="checkup">🏥 Checkup</option>
                            <option value="medication">💊 Medication</option>
                            <option value="grooming">✂️ Grooming</option>
                            <option value="other">📝 Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="label">Title *</label>
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="input-field"
                            placeholder="e.g., Annual vaccination"
                        />
                    </div>

                    <div>
                        <label className="label">Date & Time *</label>
                        <input
                            type="datetime-local"
                            required
                            value={formData.reminder_date}
                            onChange={(e) => setFormData({ ...formData, reminder_date: e.target.value })}
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label className="label">Description (Optional)</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="input-field"
                            rows={3}
                            placeholder="Additional notes..."
                        />
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 btn-outline"
                            disabled={isCreating}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 btn-primary"
                            disabled={isCreating}
                        >
                            {isCreating ? 'Creating...' : 'Create Reminder'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
