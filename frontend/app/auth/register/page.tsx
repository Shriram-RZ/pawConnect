'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types';

export default function RegisterPage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        full_name: '',
        phone_number: '',
        role: 'pet_owner' as UserRole,
    });

    const { register, isRegisterLoading } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        register(formData);
    };

    const roles = [
        {
            value: 'pet_owner' as UserRole,
            icon: '🐕',
            title: 'Pet Owner',
            description: 'Manage your pets, book appointments, and find adoption pets',
        },
        {
            value: 'shelter_admin' as UserRole,
            icon: '🏠',
            title: 'Shelter Admin',
            description: 'List pets for adoption and manage adoption requests',
        },
        {
            value: 'clinic_admin' as UserRole,
            icon: '🏥',
            title: 'Clinic Admin',
            description: 'Register your clinic and manage appointments',
        },
    ];

    return (
        <div className="min-h-screen bg-cream flex items-center justify-center px-6 py-12">
            {/* Decorative Elements */}
            <div className="absolute top-10 right-10 opacity-10 text-9xl animate-float">🐾</div>
            <div className="absolute bottom-10 left-10 opacity-10 text-8xl animate-bounce-slow">🦴</div>

            <div className="w-full max-w-2xl">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center space-x-2">
                        <span className="text-5xl">🐾</span>
                        <h1 className="text-3xl font-poppins font-bold text-darkTeal">PawConnect</h1>
                    </Link>
                    <p className="text-darkTeal/70 mt-2">Create your account and get started</p>
                </div>

                {/* Progress Indicator */}
                <div className="flex items-center justify-center mb-8">
                    <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${step >= 1 ? 'bg-warmOrange text-white' : 'bg-gray-200 text-gray-500'
                            }`}>
                            1
                        </div>
                        <div className={`w-16 h-1 ${step >= 2 ? 'bg-warmOrange' : 'bg-gray-200'}`}></div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${step >= 2 ? 'bg-warmOrange text-white' : 'bg-gray-200 text-gray-500'
                            }`}>
                            2
                        </div>
                    </div>
                </div>

                {/* Registration Card */}
                <div className="card">
                    <form onSubmit={handleSubmit}>
                        {/* Step 1: Basic Info */}
                        {step === 1 && (
                            <div className="space-y-6 animate-fade-in">
                                <h2 className="text-2xl font-poppins font-semibold text-darkTeal text-center mb-6">
                                    Basic Information
                                </h2>

                                <div>
                                    <label htmlFor="full_name" className="label">
                                        Full Name
                                    </label>
                                    <input
                                        id="full_name"
                                        type="text"
                                        required
                                        value={formData.full_name}
                                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                        className="input-field"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="label">
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="input-field"
                                        placeholder="your@email.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="label">
                                        Phone Number (Optional)
                                    </label>
                                    <input
                                        id="phone"
                                        type="tel"
                                        value={formData.phone_number}
                                        onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                                        className="input-field"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="password" className="label">
                                        Password
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        required
                                        minLength={6}
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="input-field"
                                        placeholder="••••••••"
                                    />
                                    <p className="text-sm text-darkTeal/60 mt-1">Minimum 6 characters</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="w-full btn-primary"
                                >
                                    Continue →
                                </button>
                            </div>
                        )}

                        {/* Step 2: Role Selection */}
                        {step === 2 && (
                            <div className="space-y-6 animate-fade-in">
                                <h2 className="text-2xl font-poppins font-semibold text-darkTeal text-center mb-6">
                                    Choose Your Role
                                </h2>

                                <div className="grid gap-4">
                                    {roles.map((role) => (
                                        <label
                                            key={role.value}
                                            className={`card cursor-pointer transition-all ${formData.role === role.value
                                                    ? 'ring-4 ring-warmOrange shadow-card-hover'
                                                    : 'hover:shadow-card-hover'
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="role"
                                                value={role.value}
                                                checked={formData.role === role.value}
                                                onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                                                className="sr-only"
                                            />
                                            <div className="flex items-start space-x-4">
                                                <div className="text-5xl">{role.icon}</div>
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-1">
                                                        {role.title}
                                                    </h3>
                                                    <p className="text-darkTeal/70 text-sm">{role.description}</p>
                                                </div>
                                                {formData.role === role.value && (
                                                    <div className="text-warmOrange text-2xl">✓</div>
                                                )}
                                            </div>
                                        </label>
                                    ))}
                                </div>

                                <div className="flex space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="flex-1 btn-outline"
                                    >
                                        ← Back
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isRegisterLoading}
                                        className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isRegisterLoading ? (
                                            <span className="flex items-center justify-center">
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Creating Account...
                                            </span>
                                        ) : (
                                            'Create Account'
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-darkTeal/70">
                            Already have an account?{' '}
                            <Link href="/auth/login" className="text-warmOrange font-medium hover:underline">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Back to Home */}
                <div className="text-center mt-6">
                    <Link href="/" className="text-darkTeal/70 hover:text-darkTeal transition-colors">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
