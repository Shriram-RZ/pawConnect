'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { usePets } from '@/hooks/usePets';
import { useAuth } from '@/hooks/useAuth';
import { Species, Gender, VaccinationStatus } from '@/types';
import { uploadService } from '@/services/uploadService';

export default function AddPetPage() {
    const router = useRouter();
    const { user } = useAuth();
    const { createPet, isCreating } = usePets(user?.id);

    const [formData, setFormData] = useState({
        name: '',
        species: 'dog' as Species,
        breed: '',
        age: '',
        gender: 'male' as Gender,
        weight: '',
        vaccination_status: 'pending' as VaccinationStatus,
        medical_history: '',
    });

    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUploading(true);
        let imageUrl = null;

        try {
            if (selectedImage) {
                imageUrl = await uploadService.uploadImage(selectedImage);
            }

            createPet({
                ...formData,
                age: Number(formData.age),
                weight: Number(formData.weight),
                medical_history: formData.medical_history || undefined,
                profile_image_url: imageUrl || undefined,
            });
            router.push('/pets');
        } catch (error) {
            console.error(error);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8 max-w-2xl">
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            ➕ Add New Pet
                        </h1>
                        <p className="text-darkTeal/70">Fill in your pet's information</p>
                    </div>

                    <form onSubmit={handleSubmit} className="card space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="col-span-2">
                                <label className="label">Pet Photo</label>
                                <div className="flex items-center gap-4 mt-2">
                                    {previewUrl ? (
                                        <img src={previewUrl} alt="Preview" className="w-20 h-20 rounded-full object-cover border-2 border-warmOrange" />
                                    ) : (
                                        <div className="w-20 h-20 rounded-full bg-cream border-2 border-dashed border-darkTeal/30 flex items-center justify-center text-2xl">
                                            📷
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-warmOrange/10 file:text-warmOrange hover:file:bg-warmOrange/20 cursor-pointer"
                                    />
                                </div>
                            </div>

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
                                disabled={isCreating || isUploading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 btn-primary"
                                disabled={isCreating || isUploading}
                            >
                                {isUploading ? 'Uploading Image...' : isCreating ? 'Adding Pet...' : 'Add Pet'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
