import api from '../lib/axios';
import { Pet, PetFormData } from '../types';

export const petService = {
    // Create new pet
    createPet: async (data: PetFormData): Promise<Pet> => {
        const response = await api.post<Pet>('/pets', data);
        return response.data;
    },

    // Get pet by ID
    getPetById: async (petId: number): Promise<Pet> => {
        const response = await api.get<Pet>(`/pets/${petId}`);
        return response.data;
    },

    // Update pet
    updatePet: async (petId: number, data: Partial<PetFormData>): Promise<Pet> => {
        const response = await api.put<Pet>(`/pets/${petId}`, data);
        return response.data;
    },

    // Delete pet
    deletePet: async (petId: number): Promise<void> => {
        await api.delete(`/pets/${petId}`);
    },

    // Get all pets for a user
    getUserPets: async (userId: number): Promise<Pet[]> => {
        const response = await api.get<Pet[]>(`/pets/user/${userId}`);
        return response.data;
    },
};
