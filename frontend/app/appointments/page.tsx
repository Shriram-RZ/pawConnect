'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clinicService } from '@/services/clinicService';
import { appointmentService } from '@/services/appointmentService';
import toast from 'react-hot-toast';
import { format, parseISO } from 'date-fns';

export default function AppointmentsPage() {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const [filter, setFilter] = useState('upcoming');

    // Fetch clinic
    const { data: clinic, isLoading: isClinicLoading } = useQuery({
        queryKey: ['myClinic'],
        queryFn: clinicService.getMyClinic,
        enabled: user?.role === 'clinic_admin',
    });

    // Fetch appointments
    const { data: appointments, isLoading: isAppointmentsLoading } = useQuery({
        queryKey: ['appointments', clinic?.id],
        queryFn: () => appointmentService.getClinicAppointments(clinic!.id),
        enabled: !!clinic?.id,
    });

    // Update status mutation
    const updateStatusMutation = useMutation({
        mutationFn: ({ id, status }: { id: number, status: any }) =>
            appointmentService.updateAppointmentStatus(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['appointments', clinic?.id] });
            toast.success('Appointment updated');
        },
        onError: () => {
            toast.error('Failed to update appointment');
        }
    });

    const handleConfirm = (id: number) => {
        updateStatusMutation.mutate({ id, status: 'confirmed' });
    };

    const handleCancel = (id: number) => {
        if (confirm('Are you sure you want to cancel this appointment?')) {
            updateStatusMutation.mutate({ id, status: 'cancelled' });
        }
    };

    const isLoading = isClinicLoading || isAppointmentsLoading;

    const filteredAppointments = appointments?.filter(apt => {
        if (filter === 'upcoming') {
            return apt.status === 'pending' || apt.status === 'confirmed' || apt.status === 'scheduled';
        } else {
            return apt.status === 'completed' || apt.status === 'cancelled' || apt.status === 'no_show';
        }
    }).sort((a, b) => new Date(a.appointment_date).getTime() - new Date(b.appointment_date).getTime()) || [];

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                                📅 Appointments
                            </h1>
                            <p className="text-darkTeal/70">Manage your clinic schedule</p>
                        </div>

                        <div className="flex gap-2 bg-white p-1 rounded-xl shadow-sm">
                            <button
                                onClick={() => setFilter('upcoming')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'upcoming' ? 'bg-warmOrange text-white' : 'text-darkTeal hover:bg-gray-50'}`}
                            >
                                Upcoming
                            </button>
                            <button
                                onClick={() => setFilter('past')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'past' ? 'bg-warmOrange text-white' : 'text-darkTeal hover:bg-gray-50'}`}
                            >
                                Past
                            </button>
                        </div>
                    </div>

                    <div className="card overflow-hidden">
                        {isLoading ? (
                            <div className="p-12 text-center text-darkTeal/60">Loading appointments...</div>
                        ) : filteredAppointments.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50 border-b border-gray-100">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-darkTeal">Time</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-darkTeal">Patient</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-darkTeal">Owner</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-darkTeal">Type</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-darkTeal">Status</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-darkTeal">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {filteredAppointments.map((apt) => (
                                            <tr key={apt.id} className="hover:bg-gray-50/50">
                                                <td className="px-6 py-4 text-darkTeal font-medium">
                                                    {apt.appointment_time}
                                                    <span className="block text-xs text-black/40">
                                                        {format(parseISO(apt.appointment_date), 'yyyy-MM-dd')}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-warmOrange/20 flex items-center justify-center text-sm">
                                                            {apt.pet?.species === 'dog' ? '🐕' : apt.pet?.species === 'cat' ? '🐈' : '🐾'}
                                                        </div>
                                                        <span className="font-medium text-darkTeal">{apt.pet?.name || 'Unknown'}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-darkTeal/80">{apt.user?.full_name || 'Unknown'}</td>
                                                <td className="px-6 py-4">
                                                    <span className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-medium">
                                                        {apt.reason}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-bold capitalize ${apt.status === 'confirmed' || apt.status === 'scheduled' ? 'bg-green-100 text-green-700' :
                                                            apt.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                                                apt.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                                                                    'bg-red-100 text-red-700'
                                                        }`}>
                                                        {apt.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex gap-2">
                                                        {apt.status === 'pending' && (
                                                            <button
                                                                onClick={() => handleConfirm(apt.id)}
                                                                className="text-green-600 hover:bg-green-50 p-2 rounded-lg"
                                                                title="Confirm"
                                                            >
                                                                ✅
                                                            </button>
                                                        )}
                                                        {(apt.status !== 'cancelled' && apt.status !== 'completed') && (
                                                            <button
                                                                onClick={() => handleCancel(apt.id)}
                                                                className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                                                                title="Cancel"
                                                            >
                                                                🗑️
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <div className="text-6xl mb-4">📅</div>
                                <h3 className="text-xl font-semibold text-darkTeal mb-2">No appointments</h3>
                                <p className="text-darkTeal/60">There are no appointments to show here.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
