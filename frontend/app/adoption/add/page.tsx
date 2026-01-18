'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAuth } from '@/hooks/useAuth';
import { uploadService } from '@/services/uploadService';
import { adoptionService } from '@/services/adoptionService';
import { Species } from '@/types';
import dynamic from 'next/dynamic';
import toast from 'react-hot-toast';

const MapContainer = dynamic(() => import('@/components/MapContainer'), {
    ssr: false,
    loading: () => <div className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>,
});

export default function AddAdoptionPetPage() {
    const router = useRouter();
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        species: 'dog' as Species,
        breed: '',
        age: '',
        gender: 'male',
        description: '',
        location_name: '',
        latitude: 11.0168, // Default fallback
        longitude: 76.9558,
    });

    // Initialize location from user profile
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                location_name: user.full_name || 'Shelter Location',
                latitude: user.latitude || prev.latitude,
                longitude: user.longitude || prev.longitude,
            }));
        }
    }, [user]);

    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleMapClick = (e: any) => {
        if (e.latlng) {
            setFormData(prev => ({
                ...prev,
                latitude: e.latlng.lat,
                longitude: e.latlng.lng,
            }));
            toast.success("Location updated from map");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            let imageUrl = undefined;
            if (selectedImage) {
                const uploadedUrl = await uploadService.uploadImage(selectedImage);
                if (uploadedUrl) imageUrl = uploadedUrl;
            }

            await adoptionService.listPetForAdoption({
                name: formData.name,
                species: formData.species,
                breed: formData.breed,
                age: Number(formData.age),
                gender: formData.gender,
                description: formData.description,
                location_name: formData.location_name,
                latitude: formData.latitude,
                longitude: formData.longitude,
                profile_image_url: imageUrl,
            });

            toast.success('Pet listed for adoption successfully!');
            router.push('/dashboard/shelter');
        } catch (error) {
            console.error('Failed to list pet:', error);
            toast.error('Failed to list pet. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8 max-w-2xl">
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            List Pet for Adoption 🏠
                        </h1>
                        <p className="text-darkTeal/70">Add a new pet to find them a forever home</p>
                    </div>

                    <form onSubmit={handleSubmit} className="card space-y-6">
                        {/* Image Upload */}
                        <div className="flex flex-col items-center mb-6">
                            <div className="relative group cursor-pointer">
                                {previewUrl ? (
                                    <img
                                        src={previewUrl}
                                        alt="Current"
                                        className="w-32 h-32 rounded-full object-cover border-4 border-warmOrange shadow-md"
                                    />
                                ) : (
                                    <div className="w-32 h-32 rounded-full bg-cream border-4 border-dashed border-darkTeal/30 flex items-center justify-center text-4xl text-darkTeal/50">
                                        📷
                                    </div>
                                )}
                                <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <span className="text-sm font-semibold">Upload Photo</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            </div>
                            <p className="text-sm text-darkTeal/60 mt-2">Upload a clear photo of the pet</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="label">Pet Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g., Luna"
                                />
                            </div>

                            <div>
                                <label className="label">Species *</label>
                                <select
                                    required
                                    value={formData.species}
                                    onChange={(e) => setFormData({ ...formData, species: e.target.value as Species })}
                                    className="input-field"
                                >
                                    <option value="dog">Dog 🐕</option>
                                    <option value="cat">Cat 🐈</option>
                                    <option value="bird">Bird 🐦</option>
                                    <option value="rabbit">Rabbit 🐰</option>
                                    <option value="other">Other 🐾</option>
                                </select>
                            </div>

                            <div>
                                <label className="label">Breed *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.breed}
                                    onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g., Labrador Mix"
                                />
                            </div>

                            <div>
                                <label className="label">Age (months) *</label>
                                <input
                                    type="number"
                                    required
                                    min="1"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g., 24"
                                />
                            </div>

                            <div>
                                <label className="label">Gender *</label>
                                <select
                                    required
                                    value={formData.gender}
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                    className="input-field"
                                >
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="label">Description / Story *</label>
                            <textarea
                                required
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="input-field"
                                rows={4}
                                placeholder="Tell us about the pet's personality, history, and needs..."
                            />
                        </div>

                        {/* Location Section */}
                        <div className="border-t border-gray-100 pt-6">
                            <h3 className="font-semibold text-darkTeal mb-4">📍 Shelter Location</h3>

                            <div className="mb-4">
                                <label className="label">Location Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.location_name}
                                    onChange={(e) => setFormData({ ...formData, location_name: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g. Downtown Shelter"
                                />
                            </div>

                            <div className="h-64 rounded-xl overflow-hidden border-2 border-gray-100 relative">
                                <MapContainer
                                    center={[formData.latitude, formData.longitude]}
                                    zoom={15}
                                    onMapClick={handleMapClick}
                                    markers={[{
                                        id: 1,
                                        position: [formData.latitude, formData.longitude],
                                        title: "Pet Location",
                                        description: formData.location_name
                                    }]}
                                />
                                <div className="absolute top-2 right-2 bg-white/90 px-3 py-1 rounded text-xs font-bold text-darkTeal shadow z-[400]">
                                    Click map to adjust location
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-4 pt-4">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="flex-1 btn-outline"
                                disabled={isSubmitting}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 btn-primary"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Listing Pet...' : 'List for Adoption'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
