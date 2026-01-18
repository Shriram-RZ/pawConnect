'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAuth } from '@/hooks/useAuth';
import { usePets } from '@/hooks/usePets';
import Link from 'next/link';
import { getImageUrl } from '@/utils/url';

export default function MyPetsPage() {
    const { user } = useAuth();
    const { pets, isLoading, deletePet, isDeleting } = usePets(user?.id);
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

    const handleDelete = (petId: number) => {
        deletePet(petId);
        setDeleteConfirm(null);
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                                🐾 My Pets
                            </h1>
                            <p className="text-darkTeal/70">Manage your beloved companions</p>
                        </div>
                        <Link href="/pets/add" className="btn-primary">
                            + Add New Pet
                        </Link>
                    </div>

                    {isLoading ? (
                        <div className="grid md:grid-cols-3 gap-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="card animate-pulse">
                                    <div className="bg-gray-200 h-48 rounded-xl mb-4"></div>
                                    <div className="bg-gray-200 h-6 rounded mb-2"></div>
                                    <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                                </div>
                            ))}
                        </div>
                    ) : pets && pets.length > 0 ? (
                        <div className="grid md:grid-cols-3 gap-6">
                            {pets.map((pet) => (
                                <div key={pet.id} className="card group">
                                    <div className="bg-gradient-to-br from-warmOrange to-softRed rounded-xl h-48 flex items-center justify-center mb-4 overflow-hidden">
                                        {pet.profile_image_url ? (
                                            <img src={getImageUrl(pet.profile_image_url)} alt={pet.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-8xl">
                                                {pet.species === 'dog' ? '🐕' : pet.species === 'cat' ? '🐈' : pet.species === 'bird' ? '🐦' : pet.species === 'rabbit' ? '🐰' : '🐾'}
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-1">{pet.name}</h3>
                                    <p className="text-darkTeal/70 text-sm capitalize mb-3">
                                        {pet.breed} • {Math.floor(pet.age / 12)} years old • {pet.gender}
                                    </p>

                                    <div className="flex items-center gap-2 mb-4">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${pet.vaccination_status === 'up_to_date'
                                            ? 'bg-green-100 text-green-700'
                                            : pet.vaccination_status === 'pending'
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-red-100 text-red-700'
                                            }`}>
                                            {pet.vaccination_status.replace('_', ' ')}
                                        </span>
                                        <span className="text-xs text-darkTeal/60">{pet.weight} kg</span>
                                    </div>

                                    <div className="flex gap-2">
                                        <Link href={`/pets/${pet.id}`} className="flex-1 btn-primary text-sm py-2">
                                            View Details
                                        </Link>
                                        <button
                                            onClick={() => setDeleteConfirm(pet.id)}
                                            className="px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors text-sm font-medium"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="card text-center py-16">
                            <div className="text-8xl mb-4">🐾</div>
                            <h3 className="text-2xl font-poppins font-semibold text-darkTeal mb-2">No pets yet</h3>
                            <p className="text-darkTeal/70 mb-6">Add your first pet to get started!</p>
                            <Link href="/pets/add" className="btn-primary inline-block">
                                Add Your First Pet
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-slide-up">
                        <h2 className="text-2xl font-poppins font-bold text-darkTeal mb-4">
                            Delete Pet?
                        </h2>
                        <p className="text-darkTeal/70 mb-6">
                            Are you sure you want to delete this pet? This action cannot be undone.
                        </p>
                        <div className="flex space-x-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="flex-1 btn-outline"
                                disabled={isDeleting}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleDelete(deleteConfirm)}
                                className="flex-1 bg-red-500 text-white px-6 py-3 rounded-2xl font-medium hover:bg-red-600 transition-colors"
                                disabled={isDeleting}
                            >
                                {isDeleting ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </ProtectedRoute>
    );
}
