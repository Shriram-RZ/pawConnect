import api from '../lib/axios';
import { AdoptionPet, AdoptionRequest } from '../types';

export const adoptionService = {
    // List pet for adoption
    listPetForAdoption: async (data: {
        pet_id?: number;
        name: string;
        species: string;
        breed: string;
        age: number;
        gender: string;
        description?: string;
        latitude: number;
        longitude: number;
        location_name: string;
        profile_image_url?: string;
    }): Promise<AdoptionPet> => {
        const response = await api.post<AdoptionPet>('/adoption/pets', data);
        return response.data;
    },

    // Get all available adoption pets
    getAvailablePets: async (): Promise<AdoptionPet[]> => {
        const response = await api.get<AdoptionPet[]>('/adoption/pets');
        return response.data;
    },

    // Find nearby adoption pets
    getNearbyPets: async (
        latitude: number,
        longitude: number,
        radius: number = 50 // km
    ): Promise<AdoptionPet[]> => {
        const response = await api.get<AdoptionPet[]>(
            `/adoption/pets/nearby?lat=${latitude}&lng=${longitude}&radius=${radius}`
        );
        return response.data;
    },

    // Request adoption
    requestAdoption: async (data: {
        adoption_pet_id: number;
        message?: string;
    }): Promise<AdoptionRequest> => {
        const response = await api.post<AdoptionRequest>('/adoption/request', data);
        return response.data;
    },

    // Approve adoption request (shelter admin)
    approveRequest: async (requestId: number): Promise<AdoptionRequest> => {
        const response = await api.put<AdoptionRequest>(
            `/adoption/request/${requestId}/approve`
        );
        return response.data;
    },

    // Reject adoption request (shelter admin)
    rejectRequest: async (requestId: number): Promise<AdoptionRequest> => {
        const response = await api.put<AdoptionRequest>(
            `/adoption/request/${requestId}/reject`
        );
        return response.data;
    },

    // Get adoption requests for shelter admin
    getAdoptionRequests: async (): Promise<AdoptionRequest[]> => {
        const response = await api.get<AdoptionRequest[]>('/adoption/requests');
        return response.data;
    },

    // Get my listings (Shelter Admin)
    getMyPets: async (): Promise<AdoptionPet[]> => {
        const response = await api.get<AdoptionPet[]>('/adoption/my-pets');
        return response.data;
    },

    // Get requests for my shelter
    getShelterRequests: async (): Promise<AdoptionRequest[]> => {
        const response = await api.get<AdoptionRequest[]>('/adoption/requests/my-shelter');
        return response.data;
    },
};
