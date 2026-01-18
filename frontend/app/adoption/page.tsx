'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAdoption } from '@/hooks/useAdoption';
import { AdoptionPet } from '@/types';
import dynamic from 'next/dynamic';
import { getImageUrl } from '@/utils/url';

// Dynamically import map to avoid SSR issues
const MapContainer = dynamic(() => import('@/components/MapContainer'), {
    ssr: false,
    loading: () => <div className="h-96 bg-gray-200 rounded-2xl animate-pulse"></div>,
});

export default function AdoptionPage() {
    const [selectedPet, setSelectedPet] = useState<AdoptionPet | null>(null);
    const [showRequestModal, setShowRequestModal] = useState(false);
    const [requestMessage, setRequestMessage] = useState('');
    const [userLocation, setUserLocation] = useState<[number, number]>([11.0168, 76.9558]); // Default: Coimbatore
    const [radiusKm, setRadiusKm] = useState(50);
    const [speciesFilter, setSpeciesFilter] = useState<string>('all');

    const { useNearbyPets, requestAdoption, isRequesting } = useAdoption();
    const { data: nearbyPets, isLoading } = useNearbyPets(
        userLocation[0],
        userLocation[1],
        radiusKm
    );

    // Get user's location
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation([position.coords.latitude, position.coords.longitude]);
                },
                (error) => {
                    console.log('Location access denied, using default location');
                }
            );
        }
    }, []);

    const filteredPets = nearbyPets?.filter(pet =>
        speciesFilter === 'all' || pet.species.toLowerCase() === speciesFilter.toLowerCase()
    ) || [];

    const handleRequestAdoption = () => {
        if (selectedPet) {
            requestAdoption({
                adoption_pet_id: selectedPet.id,
                message: requestMessage,
            });
            setShowRequestModal(false);
            setRequestMessage('');
            setSelectedPet(null);
        }
    };

    const mapMarkers = filteredPets.map(pet => ({
        id: pet.id,
        position: [pet.latitude, pet.longitude] as [number, number],
        title: pet.name,
        description: `${pet.breed} • ${Math.floor(pet.age / 12)} years old`,
        onClick: () => setSelectedPet(pet),
    }));

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            🏠 Find Your Perfect Companion
                        </h1>
                        <p className="text-darkTeal/70">Discover pets waiting for a loving home near you</p>
                    </div>

                    {/* Filters */}
                    <div className="card mb-6">
                        <div className="grid md:grid-cols-3 gap-4">
                            <div>
                                <label className="label">Species</label>
                                <select
                                    value={speciesFilter}
                                    onChange={(e) => setSpeciesFilter(e.target.value)}
                                    className="input-field"
                                >
                                    <option value="all">All Species</option>
                                    <option value="dog">Dogs</option>
                                    <option value="cat">Cats</option>
                                    <option value="bird">Birds</option>
                                    <option value="rabbit">Rabbits</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="label">Distance Radius: {radiusKm} km</label>
                                <input
                                    type="range"
                                    min="5"
                                    max="100"
                                    step="5"
                                    value={radiusKm}
                                    onChange={(e) => setRadiusKm(Number(e.target.value))}
                                    className="w-full"
                                />
                            </div>

                            <div className="flex items-end">
                                <div className="text-sm text-darkTeal/70">
                                    <span className="font-semibold text-warmOrange">{filteredPets.length}</span> pets found
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Split Layout: Pets List + Map */}
                    <div className="grid lg:grid-cols-2 gap-6">
                        {/* Left: Pet Cards */}
                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                            {isLoading ? (
                                // Loading skeletons
                                [1, 2, 3].map((i) => (
                                    <div key={i} className="card animate-pulse">
                                        <div className="flex gap-4">
                                            <div className="bg-gray-200 w-32 h-32 rounded-xl"></div>
                                            <div className="flex-1 space-y-3">
                                                <div className="bg-gray-200 h-6 rounded w-3/4"></div>
                                                <div className="bg-gray-200 h-4 rounded w-1/2"></div>
                                                <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : filteredPets.length > 0 ? (
                                filteredPets.map((pet) => (
                                    <div
                                        key={pet.id}
                                        onClick={() => setSelectedPet(pet)}
                                        className={`card cursor-pointer transition-all ${selectedPet?.id === pet.id
                                            ? 'ring-4 ring-warmOrange shadow-card-hover scale-105'
                                            : 'hover:shadow-card-hover hover:scale-102'
                                            }`}
                                    >
                                        <div className="flex gap-4">
                                            {/* Pet Image */}
                                            <div className="bg-gradient-to-br from-warmOrange to-softRed rounded-xl w-32 h-32 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                                {pet.profile_image_url ? (
                                                    <img src={getImageUrl(pet.profile_image_url)} alt={pet.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-6xl">
                                                        {pet.species === 'dog' ? '🐕' : pet.species === 'cat' ? '🐈' : '🐾'}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Pet Info */}
                                            <div className="flex-1">
                                                <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-1">
                                                    {pet.name}
                                                </h3>
                                                <p className="text-darkTeal/70 text-sm mb-2">
                                                    {pet.breed} • {Math.floor(pet.age / 12)} years old • {pet.gender}
                                                </p>
                                                <p className="text-darkTeal/60 text-sm mb-2 line-clamp-2">
                                                    {pet.description || 'No description available'}
                                                </p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-darkTeal/60">
                                                        📍 {pet.location_name}
                                                    </span>
                                                    {pet.distance_km && (
                                                        <span className="text-xs font-medium text-warmOrange">
                                                            {pet.distance_km.toFixed(1)} km away
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {selectedPet?.id === pet.id && (
                                            <div className="mt-4 pt-4 border-t border-gray-200">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setShowRequestModal(true);
                                                    }}
                                                    className="w-full btn-primary"
                                                >
                                                    Request Adoption
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div className="card text-center py-12">
                                    <div className="text-6xl mb-4">🐾</div>
                                    <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-2">
                                        No pets found
                                    </h3>
                                    <p className="text-darkTeal/70">
                                        Try adjusting your filters or increasing the distance radius
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Right: Map */}
                        <div className="sticky top-24">
                            <MapContainer
                                center={selectedPet ? [selectedPet.latitude, selectedPet.longitude] : userLocation}
                                zoom={selectedPet ? 15 : 11}
                                markers={mapMarkers}
                                className="h-[600px]"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Adoption Request Modal */}
            {showRequestModal && selectedPet && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-slide-up">
                        <h2 className="text-2xl font-poppins font-bold text-darkTeal mb-4">
                            Request Adoption
                        </h2>
                        <p className="text-darkTeal/70 mb-4">
                            You're requesting to adopt <span className="font-semibold text-warmOrange">{selectedPet.name}</span>
                        </p>

                        <div className="mb-6">
                            <label className="label">Message to Shelter (Optional)</label>
                            <textarea
                                value={requestMessage}
                                onChange={(e) => setRequestMessage(e.target.value)}
                                className="input-field"
                                rows={4}
                                placeholder="Tell the shelter why you'd be a great pet parent..."
                            />
                        </div>

                        <div className="flex space-x-3">
                            <button
                                onClick={() => {
                                    setShowRequestModal(false);
                                    setRequestMessage('');
                                }}
                                className="flex-1 btn-outline"
                                disabled={isRequesting}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleRequestAdoption}
                                className="flex-1 btn-primary"
                                disabled={isRequesting}
                            >
                                {isRequesting ? 'Submitting...' : 'Submit Request'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </ProtectedRoute>
    );
}
