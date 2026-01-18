'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/services/authService';
import dynamic from 'next/dynamic';
import toast from 'react-hot-toast';

const MapContainer = dynamic(() => import('@/components/MapContainer'), {
    ssr: false,
    loading: () => <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>,
});

export default function ShelterProfilePage() {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.full_name || 'My Shelter', // User name as shelter name
        address: 'Cityville', // Placeholder
        latitude: user?.latitude || 11.0168,
        longitude: user?.longitude || 76.9558,
        phone_number: user?.phone_number || '',
        description: '',
    });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.full_name,
                latitude: user.latitude || prev.latitude,
                longitude: user.longitude || prev.longitude,
                phone_number: user.phone_number || prev.phone_number,
            }));
        }
    }, [user]);

    const handleMapClick = (e: any) => {
        if (isEditing && e.latlng) {
            setFormData({
                ...formData,
                latitude: e.latlng.lat,
                longitude: e.latlng.lng,
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await authService.updateProfile({
                full_name: formData.name,
                latitude: formData.latitude,
                longitude: formData.longitude,
                phone_number: formData.phone_number,
            });
            toast.success("Shelter location updated!");
            setIsEditing(false);
        } catch (error) {
            console.error(error);
            toast.error("Failed to update profile");
        }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            🏠 Shelter Profile
                        </h1>
                        <p className="text-darkTeal/70">Manage your shelter details and location</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div className="card">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="label">Shelter Admin Name</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            disabled={!isEditing}
                                        />
                                    </div>

                                    <div>
                                        <label className="label">Address (For Display)</label>
                                        <textarea
                                            className="input-field"
                                            rows={2}
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            disabled={!isEditing}
                                            placeholder="e.g. 123 Rescue Road"
                                        />
                                    </div>

                                    <div>
                                        <label className="label">Contact Phone</label>
                                        <input
                                            type="tel"
                                            className="input-field"
                                            value={formData.phone_number}
                                            onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                                            disabled={!isEditing}
                                        />
                                    </div>

                                    <div>
                                        <label className="label">Description</label>
                                        <textarea
                                            className="input-field"
                                            rows={3}
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            disabled={!isEditing}
                                            placeholder="About your shelter..."
                                        />
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        {isEditing ? (
                                            <>
                                                <button type="button" onClick={() => setIsEditing(false)} className="flex-1 btn-outline">Cancel</button>
                                                <button type="submit" className="flex-1 btn-primary">Save Location</button>
                                            </>
                                        ) : (
                                            <button type="button" onClick={() => setIsEditing(true)} className="flex-1 btn-primary">Edit Profile</button>
                                        )}
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="card h-full flex flex-col">
                                <h3 className="font-bold text-darkTeal mb-4">📍 Location on Map</h3>
                                <p className="text-sm text-darkTeal/70 mb-4">
                                    {isEditing ? 'Click on map to set your shelter location.' : 'This location helps adopters find you.'}
                                </p>

                                <div className="flex-1 min-h-[400px] rounded-xl overflow-hidden relative border-2 border-gray-100">
                                    <MapContainer
                                        center={[formData.latitude, formData.longitude]}
                                        zoom={15}
                                        onMapClick={isEditing ? handleMapClick : undefined}
                                        markers={[{
                                            id: 1,
                                            position: [formData.latitude, formData.longitude],
                                            title: formData.name,
                                            description: "Shelter Location"
                                        }]}
                                    />
                                    {isEditing && (
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-darkTeal shadow-sm z-[400]">
                                            Tap to update location
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
