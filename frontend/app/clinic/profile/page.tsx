'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAuth } from '@/hooks/useAuth';
import { clinicService } from '@/services/clinicService';
import dynamic from 'next/dynamic';
import toast from 'react-hot-toast';

const MapContainer = dynamic(() => import('@/components/MapContainer'), {
    ssr: false,
    loading: () => <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>,
});

export default function ClinicProfilePage() {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: 'My Clinic',
        address: '',
        latitude: 11.0168,
        longitude: 76.9558,
        phone_number: '',
        email: user?.email || '',
        description: '',
        opening_time: '09:00',
        closing_time: '18:00',
    });
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [clinicId, setClinicId] = useState<number | null>(null);

    useEffect(() => {
        const fetchClinic = async () => {
            if (!user) return;
            try {
                const clinics = await clinicService.getAllClinics();
                const myClinic = clinics.find(c => c.admin_id === user.id);

                if (myClinic) {
                    setClinicId(myClinic.id);
                    setFormData({
                        name: myClinic.name,
                        address: myClinic.address,
                        latitude: myClinic.latitude,
                        longitude: myClinic.longitude,
                        phone_number: myClinic.phone_number || '',
                        email: myClinic.email,
                        description: myClinic.description || '',
                        opening_time: myClinic.opening_hours?.open || '09:00',
                        closing_time: myClinic.opening_hours?.close || '18:00',
                    });
                    setIsEditing(false); // View mode initially if exists
                } else {
                    setIsEditing(true); // Edit mode if new (to register)
                }
            } catch (error) {
                console.error("Failed to fetch clinic", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchClinic();
    }, [user]);

    // Handle map click to set location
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
            if (clinicId) {
                await clinicService.updateClinic(clinicId, {
                    ...formData,
                    opening_hours: { open: formData.opening_time, close: formData.closing_time }
                });
                toast.success("Clinic updated successfully!");
            } else {
                const newClinic = await clinicService.registerClinic({
                    ...formData,
                    opening_hours: { open: formData.opening_time, close: formData.closing_time }
                });
                setClinicId(newClinic.id);
                toast.success("Clinic registered on map!");
            }
            setIsEditing(false);
        } catch (error) {
            console.error(error);
            toast.error("Failed to save profile");
        }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            🏥 Clinic Profile
                        </h1>
                        <p className="text-darkTeal/70">Manage your clinic details and location</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div className="card">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="label">Clinic Name</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            disabled={!isEditing}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="label">Address</label>
                                        <textarea
                                            className="input-field"
                                            rows={2}
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            disabled={!isEditing}
                                            placeholder="123 Vet Street, Cityville"
                                            required
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="label">Opening Time</label>
                                            <input
                                                type="time"
                                                className="input-field"
                                                value={formData.opening_time}
                                                onChange={(e) => setFormData({ ...formData, opening_time: e.target.value })}
                                                disabled={!isEditing}
                                            />
                                        </div>
                                        <div>
                                            <label className="label">Closing Time</label>
                                            <input
                                                type="time"
                                                className="input-field"
                                                value={formData.closing_time}
                                                onChange={(e) => setFormData({ ...formData, closing_time: e.target.value })}
                                                disabled={!isEditing}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="label">Contact Phone</label>
                                        <input
                                            type="tel"
                                            className="input-field"
                                            value={formData.phone_number}
                                            onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                                            disabled={!isEditing}
                                            required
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
                                            placeholder="Tell pet owners about your services..."
                                        />
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        {isEditing ? (
                                            <>
                                                <button type="button" onClick={() => setIsEditing(false)} className="flex-1 btn-outline">Cancel</button>
                                                <button type="submit" className="flex-1 btn-primary">Save & Register</button>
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
                                    {isEditing ? 'Click/Tap on the map to set your clinic location.' : 'This location is visible to pet owners.'}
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
                                            description: formData.address
                                        }]}
                                    />
                                    {isEditing && (
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-darkTeal shadow-sm z-[400]">
                                            Tap to update location
                                        </div>
                                    )}
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-4 text-xs text-darkTeal/60 bg-gray-50 p-3 rounded-lg">
                                    <div>Lat: {formData.latitude.toFixed(6)}</div>
                                    <div>Lng: {formData.longitude.toFixed(6)}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
