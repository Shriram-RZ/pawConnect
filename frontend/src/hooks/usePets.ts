import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { petService } from '../services/petService';
import { Pet, PetFormData } from '../types';
import toast from 'react-hot-toast';

export const usePets = (userId?: number) => {
    const queryClient = useQueryClient();

    // Get user pets
    const { data: pets, isLoading } = useQuery<Pet[]>({
        queryKey: ['pets', userId],
        queryFn: () => petService.getUserPets(userId!),
        enabled: !!userId,
    });

    // Create pet mutation
    const createPetMutation = useMutation({
        mutationFn: (data: PetFormData) => petService.createPet(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            toast.success('Pet added successfully!');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to add pet');
        },
    });

    // Update pet mutation
    const updatePetMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<PetFormData> }) =>
            petService.updatePet(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            toast.success('Pet updated successfully!');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to update pet');
        },
    });

    // Delete pet mutation
    const deletePetMutation = useMutation({
        mutationFn: (id: number) => petService.deletePet(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            toast.success('Pet deleted successfully!');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to delete pet');
        },
    });

    return {
        pets,
        isLoading,
        createPet: createPetMutation.mutate,
        updatePet: updatePetMutation.mutate,
        deletePet: deletePetMutation.mutate,
        isCreating: createPetMutation.isPending,
        isUpdating: updatePetMutation.isPending,
        isDeleting: deletePetMutation.isPending,
    };
};

// Hook for single pet
export const usePet = (petId?: number) => {
    const { data: pet, isLoading } = useQuery<Pet>({
        queryKey: ['pet', petId],
        queryFn: () => petService.getPetById(petId!),
        enabled: !!petId,
    });

    return { pet, isLoading };
};
