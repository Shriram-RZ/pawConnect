import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adoptionService } from '../services/adoptionService';
import { AdoptionPet } from '../types';
import toast from 'react-hot-toast';

export const useAdoption = () => {
    const queryClient = useQueryClient();

    // Get all available adoption pets
    const { data: adoptionPets, isLoading } = useQuery<AdoptionPet[]>({
        queryKey: ['adoptionPets'],
        queryFn: adoptionService.getAvailablePets,
    });

    // Get nearby adoption pets
    const useNearbyPets = (lat?: number, lng?: number, radius?: number) => {
        return useQuery<AdoptionPet[]>({
            queryKey: ['nearbyPets', lat, lng, radius],
            queryFn: () => adoptionService.getNearbyPets(lat!, lng!, radius),
            enabled: !!lat && !!lng,
        });
    };

    // Request adoption mutation
    const requestAdoptionMutation = useMutation({
        mutationFn: (data: { adoption_pet_id: number; message?: string }) =>
            adoptionService.requestAdoption(data),
        onSuccess: () => {
            toast.success('Adoption request submitted successfully!');
            queryClient.invalidateQueries({ queryKey: ['adoptionRequests'] });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to submit request');
        },
    });

    // Get shelter's own pets
    const { data: myPets, isLoading: isLoadingMyPets } = useQuery<AdoptionPet[]>({
        queryKey: ['myAdoptionPets'],
        queryFn: adoptionService.getMyPets,
    });

    // Get shelter's incoming requests
    const { data: shelterRequests, isLoading: isLoadingRequests } = useQuery({
        queryKey: ['shelterRequests'],
        queryFn: adoptionService.getShelterRequests,
    });

    // Approve/Reject mutations
    const approveRequestMutation = useMutation({
        mutationFn: adoptionService.approveRequest,
        onSuccess: () => {
            toast.success('Request approved');
            queryClient.invalidateQueries({ queryKey: ['shelterRequests'] });
            queryClient.invalidateQueries({ queryKey: ['myAdoptionPets'] });
        },
    });

    const rejectRequestMutation = useMutation({
        mutationFn: adoptionService.rejectRequest,
        onSuccess: () => {
            toast.success('Request rejected');
            queryClient.invalidateQueries({ queryKey: ['shelterRequests'] });
            queryClient.invalidateQueries({ queryKey: ['myAdoptionPets'] });
        },
    });

    return {
        adoptionPets,
        isLoading,
        myPets,
        isLoadingMyPets,
        shelterRequests,
        isLoadingRequests,
        useNearbyPets,
        requestAdoption: requestAdoptionMutation.mutate,
        isRequesting: requestAdoptionMutation.isPending,
        approveRequest: approveRequestMutation.mutate,
        rejectRequest: rejectRequestMutation.mutate,
    };
};
