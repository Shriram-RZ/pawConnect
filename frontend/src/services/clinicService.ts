import api from '../lib/axios';
import { Clinic } from '../types';

export const clinicService = {
    // Register new clinic (clinic admin)
    registerClinic: async (data: {
        name: string;
        address: string;
        latitude: number;
        longitude: number;
        phone_number: string;
        email: string;
        description?: string;
        opening_hours?: Record<string, string>;
    }): Promise<Clinic> => {
        const response = await api.post<Clinic>('/clinics', data);
        return response.data;
    },

    // Get all clinics
    getAllClinics: async (): Promise<Clinic[]> => {
        const response = await api.get<Clinic[]>('/clinics');
        return response.data;
    },

    // Find nearby clinics
    getNearbyClinics: async (
        latitude: number,
        longitude: number,
        radius: number = 50 // km
    ): Promise<Clinic[]> => {
        const response = await api.get<Clinic[]>(
            `/clinics/nearby?lat=${latitude}&lng=${longitude}&radius=${radius}`
        );
        return response.data;
    },

    // Update clinic
    updateClinic: async (id: number, data: Partial<Clinic>): Promise<Clinic> => {
        const response = await api.put<Clinic>(`/clinics/${id}`, data);
        return response.data;
    },

    // Get clinic by ID
    getClinicById: async (clinicId: number): Promise<Clinic> => {
        const response = await api.get<Clinic>(`/clinics/${clinicId}`);
        return response.data;
    },

    // Get my clinic
    getMyClinic: async (): Promise<Clinic> => {
        const response = await api.get<Clinic>('/clinics/my');
        return response.data;
    },
};
