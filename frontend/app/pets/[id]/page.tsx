'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { usePet } from '@/hooks/usePets';
import { useQuery } from '@tanstack/react-query';
import { aiService } from '@/services/aiService';
import Link from 'next/link';
import { getImageUrl } from '@/utils/url';

export default function PetDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const petId = parseInt(resolvedParams.id);
    const { pet, isLoading } = usePet(petId);

    const { data: suggestions } = useQuery({
        queryKey: ['aiSuggestions', petId],
        queryFn: () => aiService.getPetSuggestions(petId),
        enabled: !!petId,
    });

    if (isLoading) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen bg-cream">
                    <DashboardNav />
                    <div className="container mx-auto px-6 py-8">
                        <div className="card animate-pulse">
                            <div className="bg-gray-200 h-64 rounded-xl mb-4"></div>
                            <div className="bg-gray-200 h-8 rounded mb-2"></div>
                            <div className="bg-gray-200 h-6 rounded w-2/3"></div>
                        </div>
                    </div>
                </div>
            </ProtectedRoute>
        );
    }

    if (!pet) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen bg-cream">
                    <DashboardNav />
                    <div className="container mx-auto px-6 py-8">
                        <div className="card text-center py-12">
                            <h2 className="text-2xl font-poppins font-bold text-darkTeal mb-2">Pet not found</h2>
                            <Link href="/pets" className="btn-primary inline-block mt-4">
                                Back to My Pets
                            </Link>
                        </div>
                    </div>
                </div>
            </ProtectedRoute>
        );
    }

    const suggestionsByType = suggestions?.reduce((acc, suggestion) => {
        if (!acc[suggestion.suggestion_type]) {
            acc[suggestion.suggestion_type] = [];
        }
        acc[suggestion.suggestion_type].push(suggestion);
        return acc;
    }, {} as Record<string, typeof suggestions>);

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="mb-6">
                        <Link href="/pets" className="text-warmOrange hover:underline">
                            ← Back to My Pets
                        </Link>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Pet Profile Card */}
                        <div className="lg:col-span-1">
                            <div className="card sticky top-24">
                                <div className="bg-gradient-to-br from-warmOrange to-softRed rounded-xl h-64 flex items-center justify-center mb-6 overflow-hidden">
                                    {pet.profile_image_url ? (
                                        <img src={getImageUrl(pet.profile_image_url)} alt={pet.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-9xl">
                                            {pet.species === 'dog' ? '🐕' : pet.species === 'cat' ? '🐈' : pet.species === 'bird' ? '🐦' : pet.species === 'rabbit' ? '🐰' : '🐾'}
                                        </span>
                                    )}
                                </div>

                                <h1 className="text-3xl font-poppins font-bold text-darkTeal mb-2">{pet.name}</h1>
                                <p className="text-darkTeal/70 capitalize mb-4">
                                    {pet.breed} • {Math.floor(pet.age / 12)} years old
                                </p>

                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-darkTeal/70">Gender:</span>
                                        <span className="font-medium text-darkTeal capitalize">{pet.gender}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-darkTeal/70">Weight:</span>
                                        <span className="font-medium text-darkTeal">{pet.weight} kg</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-darkTeal/70">Vaccination:</span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${pet.vaccination_status === 'up_to_date'
                                            ? 'bg-green-100 text-green-700'
                                            : pet.vaccination_status === 'pending'
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-red-100 text-red-700'
                                            }`}>
                                            {pet.vaccination_status.replace('_', ' ')}
                                        </span>
                                    </div>
                                </div>

                                {pet.medical_history && (
                                    <div className="mb-6">
                                        <h3 className="font-semibold text-darkTeal mb-2">Medical History</h3>
                                        <p className="text-sm text-darkTeal/70 bg-cream/50 rounded-lg p-3">
                                            {pet.medical_history}
                                        </p>
                                    </div>
                                )}

                                <Link href={`/pets/${pet.id}/edit`} className="w-full btn-primary">
                                    Edit Pet Info
                                </Link>
                            </div>
                        </div>

                        {/* AI Suggestions */}
                        <div className="lg:col-span-2 space-y-6">
                            <div>
                                <h2 className="text-2xl font-poppins font-bold text-darkTeal mb-4">
                                    🤖 AI Care Suggestions
                                </h2>

                                {suggestions && suggestions.length > 0 ? (
                                    <div className="space-y-4">
                                        {Object.entries(suggestionsByType || {}).map(([type, typeSuggestions]) => (
                                            <div key={type} className="card">
                                                <div className="flex items-center gap-2 mb-3">
                                                    <span className="text-2xl">
                                                        {type === 'health' ? '🏥' : type === 'diet' ? '🍖' : type === 'exercise' ? '🏃' : '💉'}
                                                    </span>
                                                    <h3 className="text-xl font-poppins font-semibold text-darkTeal capitalize">
                                                        {type}
                                                    </h3>
                                                </div>

                                                <div className="space-y-3">
                                                    {typeSuggestions?.map((suggestion) => (
                                                        <div key={suggestion.id} className="bg-cream/50 rounded-lg p-4">
                                                            <div className="flex items-start justify-between mb-2">
                                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${suggestion.priority === 'high'
                                                                    ? 'bg-red-100 text-red-700'
                                                                    : suggestion.priority === 'medium'
                                                                        ? 'bg-yellow-100 text-yellow-700'
                                                                        : 'bg-blue-100 text-blue-700'
                                                                    }`}>
                                                                    {suggestion.priority} priority
                                                                </span>
                                                            </div>
                                                            <p className="text-darkTeal/80">{suggestion.content}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="card text-center py-12">
                                        <div className="text-6xl mb-4">🤖</div>
                                        <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-2">
                                            No AI suggestions yet
                                        </h3>
                                        <p className="text-darkTeal/70">
                                            AI suggestions will appear here based on your pet's profile
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Quick Actions */}
                            <div className="grid md:grid-cols-2 gap-4">
                                <Link href="/clinics" className="card text-center group hover:scale-105 transition-transform cursor-pointer">
                                    <div className="text-5xl mb-3">🏥</div>
                                    <h3 className="font-poppins font-semibold text-darkTeal">Book Checkup</h3>
                                </Link>

                                <Link href="/reminders" className="card text-center group hover:scale-105 transition-transform cursor-pointer">
                                    <div className="text-5xl mb-3">⏰</div>
                                    <h3 className="font-poppins font-semibold text-darkTeal">Set Reminder</h3>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
