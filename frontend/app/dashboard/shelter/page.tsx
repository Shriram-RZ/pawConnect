'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAuth } from '@/hooks/useAuth';
import { useAdoption } from '@/hooks/useAdoption';
import Link from 'next/link';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { adoptionService } from '@/services/adoptionService';
import toast from 'react-hot-toast';
import { getImageUrl } from '@/utils/url';

export default function ShelterDashboard() {
    const { user } = useAuth();
    const { adoptionPets, isLoading } = useAdoption();
    const queryClient = useQueryClient();

    // This is a placeholder for shelter-specific pets. 
    // Ideally backend should filter by shelter_id or we filter on frontend if user has shelter_id
    const shelterPets = adoptionPets; // For now show all, assuming backend filters for shelter admin

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    {/* Welcome Section */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            Welcome, {user?.full_name?.split(' ')[0] || 'Admin'}! 🏠
                        </h1>
                        <p className="text-darkTeal/70">Manage your shelter's pets and adoption requests</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        <div className="card bg-gradient-to-br from-warmOrange/20 to-white border-none">
                            <h3 className="font-semibold text-darkTeal mb-2">Total Pets Listed</h3>
                            <p className="text-4xl font-bold text-warmOrange">{shelterPets?.length || 0}</p>
                        </div>
                        <div className="card bg-gradient-to-br from-softRed/20 to-white border-none">
                            <h3 className="font-semibold text-darkTeal mb-2">Pending Requests</h3>
                            <p className="text-4xl font-bold text-softRed">0</p>
                        </div>
                        <div className="card bg-gradient-to-br from-darkTeal/10 to-white border-none">
                            <h3 className="font-semibold text-darkTeal mb-2">Adopted This Month</h3>
                            <p className="text-4xl font-bold text-darkTeal">0</p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-poppins font-bold text-darkTeal">Your Pets</h2>
                        <Link href="/adoption/add" className="btn-primary">
                            + List New Pet
                        </Link>
                    </div>

                    {/* Pets Grid */}
                    <div className="grid md:grid-cols-3 gap-6">
                        {isLoading ? (
                            [1, 2, 3].map((i) => (
                                <div key={i} className="card animate-pulse h-64 bg-gray-200"></div>
                            ))
                        ) : shelterPets && shelterPets.length > 0 ? (
                            shelterPets.map((pet) => (
                                <div key={pet.id} className="card group">
                                    <div className="bg-gradient-to-br from-warmOrange to-softRed rounded-xl h-48 flex items-center justify-center mb-4 relative overflow-hidden">
                                        {pet.profile_image_url ? (
                                            <img src={getImageUrl(pet.profile_image_url)} alt={pet.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-8xl">
                                                {pet.species === 'dog' ? '🐕' : pet.species === 'cat' ? '🐈' : '🐾'}
                                            </span>
                                        )}
                                        <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-white text-darkTeal shadow-sm`}>
                                            {pet.adoption_status}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-1">{pet.name}</h3>
                                    <p className="text-darkTeal/70 text-sm mb-3">
                                        {pet.breed} • {Math.floor(pet.age / 12)} yrs • {pet.gender}
                                    </p>

                                    <div className="flex gap-2">
                                        <button className="flex-1 btn-outline py-2 text-sm">Edit</button>
                                        <Link href={`/adoption/manage`} className="flex-1 btn-primary py-2 text-sm text-center">View Requests</Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-3 card text-center py-12">
                                <div className="text-6xl mb-4">🏠</div>
                                <h3 className="text-xl font-semibold text-darkTeal">No pets listed yet</h3>
                                <p className="text-darkTeal/60 mb-6">Start by listing your first pet for adoption</p>
                                <Link href="/adoption/add" className="btn-primary">
                                    List New Pet
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
