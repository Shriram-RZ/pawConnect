'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { usePets } from '@/hooks/usePets';
import { useAuth } from '@/hooks/useAuth';
import { Species, Gender, VaccinationStatus } from '@/types';
import toast from 'react-hot-toast';
import { uploadService } from '@/services/uploadService';
import { getImageUrl } from '@/utils/url';

export default function EditPetPage() {
    const router = useRouter();
    const params = useParams();
    const petId = Number(params.id);
    const { user } = useAuth();
    const { pets, updatePet, isLoading } = usePets(user?.id);

    const [formData, setFormData] = useState({
        name: '',
        species: 'dog' as Species,
        breed: '',
        age: '',
        gender: 'male' as Gender,
        weight: '',
        vaccination_status: 'pending' as VaccinationStatus,
        medical_history: '',
        profile_image_url: undefined as string | undefined,
    });

    const [isUpdating, setIsUpdating] = useState(false);
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    useEffect(() => {
        if (pets) {
            const pet = pets.find(p => p.id === petId);
            if (pet) {
                setFormData({
                    name: pet.name,
                    species: pet.species,
                    breed: pet.breed,
                    age: String(pet.age),
                    gender: pet.gender,
                    weight: String(pet.weight),
                    vaccination_status: pet.vaccination_status,
                    medical_history: pet.medical_history || '',
                    profile_image_url: pet.profile_image_url,
                });
                if (pet.profile_image_url) {
                    setPreviewUrl(getImageUrl(pet.profile_image_url));
                }
            } else if (!isLoading) {
                toast.error('Pet not found');
                router.push('/pets');
            }
        }
    }, [pets, petId, isLoading, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUpdating(true);
        let imageUrl = formData.profile_image_url;

        try {
            if (selectedImage) {
                const uploadedUrl = await uploadService.uploadImage(selectedImage);
                if (uploadedUrl) {
                    imageUrl = uploadedUrl;
                }
            }

            await updatePet({
                id: petId,
                data: {
                    ...formData,
                    age: Number(formData.age),
                    weight: Number(formData.weight),
                    medical_history: formData.medical_history || undefined,
                    profile_image_url: imageUrl,
                }
            });
            toast.success('Pet updated successfully!');
            router.push(`/pets/${petId}`);
        } catch (error) {
            console.error('Failed to update pet:', error);
        } finally {
            setIsUpdating(false);
        }
    };

    if (isLoading) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen bg-cream flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-darkTeal"></div>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8 max-w-2xl">
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            ✏️ Edit Pet
                        </h1>
                        <p className="text-darkTeal/70">Update your pet's information</p>
                    </div>

                    <form onSubmit={handleSubmit} className="card space-y-6">
                        {/* Image Upload Section */}
                        <div className="flex flex-col items-center mb-6">
                            <div className="relative group cursor-pointer">
                                {previewUrl ? (
                                    <img
                                        src={previewUrl}
                                        alt="Pet Preview"
                                        className="w-32 h-32 rounded-full object-cover border-4 border-warmOrange shadow-md"
                                    />
                                ) : (
                                    <div className="w-32 h-32 rounded-full bg-cream border-4 border-dashed border-darkTeal/30 flex items-center justify-center text-4xl text-darkTeal/50">
                                        📷
                                    </div>
                                )}
                                <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <span className="text-sm font-semibold">Change</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            </div>
                            <p className="text-sm text-darkTeal/60 mt-2">Click to upload new photo</p>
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
                                    placeholder="e.g., Max, Bella"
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
                                    placeholder="e.g., Golden Retriever"
                                />
                            </div>

                            <div>
                                <label className="label">Age (in months) *</label>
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
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as Gender })}
                                    className="input-field"
                                >
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>

                            <div>
                                <label className="label">Weight (kg) *</label>
                                <input
                                    type="number"
                                    required
                                    min="0.1"
                                    step="0.1"
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g., 25.5"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="label">Vaccination Status *</label>
                            <select
                                required
                                value={formData.vaccination_status}
                                onChange={(e) => setFormData({ ...formData, vaccination_status: e.target.value as VaccinationStatus })}
                                className="input-field"
                            >
                                <option value="up_to_date">Up to Date ✅</option>
                                <option value="pending">Pending ⏳</option>
                                <option value="overdue">Overdue ⚠️</option>
                                <option value="not_vaccinated">Not Vaccinated ❌</option>
                            </select>
                        </div>

                        <div>
                            <label className="label">Medical History (Optional)</label>
                            <textarea
                                value={formData.medical_history}
                                onChange={(e) => setFormData({ ...formData, medical_history: e.target.value })}
                                className="input-field"
                                rows={4}
                                placeholder="Any medical conditions, allergies, or past treatments..."
                            />
                        </div>

                        <div className="flex space-x-4 pt-4">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="flex-1 btn-outline"
                                disabled={isUpdating}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 btn-primary"
                                disabled={isUpdating}
                            >
                                {isUpdating ? 'Updating...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
