'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useClinics } from '@/hooks/useClinics';
import { usePets } from '@/hooks/usePets';
import { useAuth } from '@/hooks/useAuth';
import { Clinic } from '@/types';
import dynamic from 'next/dynamic';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { appointmentService } from '@/services/appointmentService';
import toast from 'react-hot-toast';

const MapContainer = dynamic(() => import('@/components/MapContainer'), {
    ssr: false,
    loading: () => <div className="h-96 bg-gray-200 rounded-2xl animate-pulse"></div>,
});

export default function ClinicsPage() {
    const { user } = useAuth();
    const [userLocation, setUserLocation] = useState<[number, number]>([11.0168, 76.9558]);
    const [radiusKm, setRadiusKm] = useState(50);
    const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
    const [showBookingModal, setShowBookingModal] = useState(false);

    const { useNearbyClinics } = useClinics();
    const { data: nearbyClinics, isLoading } = useNearbyClinics(
        userLocation[0],
        userLocation[1],
        radiusKm
    );

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation([position.coords.latitude, position.coords.longitude]);
                },
                () => console.log('Location access denied')
            );
        }
    }, []);

    const mapMarkers = nearbyClinics?.map(clinic => ({
        id: clinic.id,
        position: [clinic.latitude, clinic.longitude] as [number, number],
        title: clinic.name,
        description: `${clinic.address}`,
        onClick: () => setSelectedClinic(clinic),
    })) || [];

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            🏥 Find Nearby Clinics
                        </h1>
                        <p className="text-darkTeal/70">Book appointments at veterinary clinics near you</p>
                    </div>

                    {/* Filters */}
                    <div className="card mb-6">
                        <div className="grid md:grid-cols-2 gap-4">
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
                                    <span className="font-semibold text-warmOrange">{nearbyClinics?.length || 0}</span> clinics found
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map and Clinic List */}
                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Clinic List Sidebar */}
                        <div className="lg:col-span-1 space-y-4 max-h-[600px] overflow-y-auto pr-2">
                            {isLoading ? (
                                [1, 2, 3].map((i) => (
                                    <div key={i} className="card animate-pulse">
                                        <div className="bg-gray-200 h-6 rounded mb-2"></div>
                                        <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
                                        <div className="bg-gray-200 h-4 rounded w-1/2"></div>
                                    </div>
                                ))
                            ) : nearbyClinics && nearbyClinics.length > 0 ? (
                                nearbyClinics.map((clinic) => (
                                    <div
                                        key={clinic.id}
                                        onClick={() => setSelectedClinic(clinic)}
                                        className={`card cursor-pointer transition-all ${selectedClinic?.id === clinic.id
                                            ? 'ring-4 ring-warmOrange shadow-card-hover'
                                            : 'hover:shadow-card-hover'
                                            }`}
                                    >
                                        <h3 className="text-lg font-poppins font-semibold text-darkTeal mb-2">
                                            {clinic.name}
                                        </h3>
                                        <p className="text-sm text-darkTeal/70 mb-2">{clinic.address}</p>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-darkTeal/60">📞 {clinic.phone_number}</span>
                                            {clinic.distance_km && (
                                                <span className="font-medium text-warmOrange">
                                                    {clinic.distance_km.toFixed(1)} km
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-3 flex gap-2">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedClinic(clinic);
                                                    setShowBookingModal(true);
                                                }}
                                                className="flex-1 btn-primary text-xs py-2"
                                            >
                                                Book Appointment
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedClinic(clinic);
                                                }}
                                                className="btn-outline text-xs px-3 py-2"
                                            >
                                                Details
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="card text-center py-8">
                                    <div className="text-5xl mb-3">🏥</div>
                                    <p className="text-darkTeal/70">No clinics found</p>
                                </div>
                            )}
                        </div>

                        {/* Map */}
                        <div className="lg:col-span-2">
                            <MapContainer
                                center={selectedClinic ? [selectedClinic.latitude, selectedClinic.longitude] : userLocation}
                                zoom={selectedClinic ? 15 : 11}
                                markers={mapMarkers}
                                className="h-[600px]"
                            />

                            {selectedClinic && (
                                <div className="card mt-4">
                                    <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-3">
                                        {selectedClinic.name}
                                    </h3>
                                    <div className="space-y-2 mb-4">
                                        <p className="text-darkTeal/70">📍 {selectedClinic.address}</p>
                                        <p className="text-darkTeal/70">📞 {selectedClinic.phone_number}</p>
                                        <p className="text-darkTeal/70">✉️ {selectedClinic.email}</p>
                                        {selectedClinic.description && (
                                            <p className="text-darkTeal/70 mt-2">{selectedClinic.description}</p>
                                        )}
                                    </div>

                                    {selectedClinic.doctors && selectedClinic.doctors.length > 0 && (
                                        <div className="mb-4">
                                            <h4 className="font-semibold text-darkTeal mb-2">Available Doctors:</h4>
                                            <div className="space-y-2">
                                                {selectedClinic.doctors.map((doctor) => (
                                                    <div key={doctor.id} className="bg-cream/50 rounded-lg p-3">
                                                        <p className="font-medium text-darkTeal">{doctor.name}</p>
                                                        {doctor.specialization && (
                                                            <p className="text-sm text-darkTeal/70">{doctor.specialization}</p>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <button
                                        onClick={() => setShowBookingModal(true)}
                                        className="w-full btn-primary"
                                    >
                                        Book Appointment
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Modal */}
            {showBookingModal && selectedClinic && user && (
                <BookingModal
                    clinic={selectedClinic}
                    userId={user.id}
                    onClose={() => setShowBookingModal(false)}
                />
            )}
        </ProtectedRoute>
    );
}

function BookingModal({ clinic, userId, onClose }: { clinic: Clinic; userId: number; onClose: () => void }) {
    const { pets } = usePets(userId);
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState({
        pet_id: '',
        doctor_id: '',
        appointment_date: '',
        appointment_time: '',
        reason: '',
        notes: '',
    });

    const bookMutation = useMutation({
        mutationFn: () => appointmentService.bookAppointment({
            clinic_id: clinic.id,
            doctor_id: formData.doctor_id ? Number(formData.doctor_id) : undefined,
            pet_id: Number(formData.pet_id),
            appointment_date: formData.appointment_date,
            appointment_time: formData.appointment_time,
            reason: formData.reason,
            notes: formData.notes || undefined,
        }),
        onSuccess: () => {
            toast.success('Appointment booked successfully!');
            queryClient.invalidateQueries({ queryKey: ['appointments'] });
            onClose();
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Failed to book appointment');
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        bookMutation.mutate();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[2000] p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto animate-slide-up shadow-2xl">
                <h2 className="text-2xl font-poppins font-bold text-darkTeal mb-4">
                    Book Appointment
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label">Select Pet *</label>
                        <select
                            required
                            value={formData.pet_id}
                            onChange={(e) => setFormData({ ...formData, pet_id: e.target.value })}
                            className="input-field"
                        >
                            <option value="">Choose a pet</option>
                            {pets?.map((pet) => (
                                <option key={pet.id} value={pet.id}>
                                    {pet.name} ({pet.species})
                                </option>
                            ))}
                        </select>
                    </div>

                    {clinic.doctors && clinic.doctors.length > 0 && (
                        <div>
                            <label className="label">Select Doctor (Optional)</label>
                            <select
                                value={formData.doctor_id}
                                onChange={(e) => setFormData({ ...formData, doctor_id: e.target.value })}
                                className="input-field"
                            >
                                <option value="">Any available doctor</option>
                                {clinic.doctors.map((doctor) => (
                                    <option key={doctor.id} value={doctor.id}>
                                        {doctor.name} {doctor.specialization ? `- ${doctor.specialization}` : ''}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">Date *</label>
                            <input
                                type="date"
                                required
                                min={new Date().toISOString().split('T')[0]}
                                value={formData.appointment_date}
                                onChange={(e) => setFormData({ ...formData, appointment_date: e.target.value })}
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="label">Time *</label>
                            <input
                                type="time"
                                required
                                value={formData.appointment_time}
                                onChange={(e) => setFormData({ ...formData, appointment_time: e.target.value })}
                                className="input-field"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label">Reason for Visit *</label>
                        <input
                            type="text"
                            required
                            value={formData.reason}
                            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                            className="input-field"
                            placeholder="e.g., Annual checkup, Vaccination"
                        />
                    </div>

                    <div>
                        <label className="label">Additional Notes</label>
                        <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            className="input-field"
                            rows={3}
                            placeholder="Any additional information for the vet..."
                        />
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 btn-outline"
                            disabled={bookMutation.isPending}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 btn-primary"
                            disabled={bookMutation.isPending}
                        >
                            {bookMutation.isPending ? 'Booking...' : 'Book Appointment'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
