import { useQuery } from '@tanstack/react-query';
import { clinicService } from '../services/clinicService';
import { Clinic } from '../types';

export const useClinics = () => {
    // Get all clinics
    const { data: clinics, isLoading } = useQuery<Clinic[]>({
        queryKey: ['clinics'],
        queryFn: clinicService.getAllClinics,
    });

    // Get nearby clinics
    const useNearbyClinics = (lat?: number, lng?: number, radius?: number) => {
        return useQuery<Clinic[]>({
            queryKey: ['nearbyClinics', lat, lng, radius],
            queryFn: () => clinicService.getNearbyClinics(lat!, lng!, radius),
            enabled: !!lat && !!lng,
        });
    };

    return {
        clinics,
        isLoading,
        useNearbyClinics,
    };
};
