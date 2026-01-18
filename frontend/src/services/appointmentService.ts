import api from '../lib/axios';
import { Appointment, AppointmentFormData, AppointmentStatus } from '../types';

export const appointmentService = {
    // Book new appointment
    bookAppointment: async (data: AppointmentFormData): Promise<Appointment> => {
        const response = await api.post<Appointment>('/appointments', data);
        return response.data;
    },

    // Get user appointments
    getUserAppointments: async (userId: number): Promise<Appointment[]> => {
        const response = await api.get<Appointment[]>(`/appointments/user/${userId}`);
        return response.data;
    },

    // Cancel appointment
    cancelAppointment: async (appointmentId: number): Promise<Appointment> => {
        const response = await api.put<Appointment>(
            `/appointments/${appointmentId}/cancel`
        );
        return response.data;
    },

    // Get appointment by ID
    getAppointmentById: async (appointmentId: number): Promise<Appointment> => {
        const response = await api.get<Appointment>(`/appointments/${appointmentId}`);
        return response.data;
    },

    // Get clinic appointments
    getClinicAppointments: async (clinic_id: number): Promise<Appointment[]> => {
        const response = await api.get<Appointment[]>(`/appointments/clinic/${clinic_id}`);
        return response.data;
    },

    // Update appointment status
    updateAppointmentStatus: async (appointmentId: number, status: AppointmentStatus): Promise<Appointment> => {
        const response = await api.put<Appointment>(
            `/appointments/${appointmentId}/status?status=${status}`
        );
        return response.data;
    },
};
