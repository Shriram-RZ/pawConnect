'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function DashboardNav() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
    };

    return (
        <nav className="bg-white shadow-soft sticky top-0 z-[1000]">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/dashboard" className="flex items-center space-x-2">
                        <span className="text-3xl">🐾</span>
                        <h1 className="text-2xl font-poppins font-bold text-darkTeal">PawConnect</h1>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link href="/dashboard" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                            Dashboard
                        </Link>

                        {user?.role === 'pet_owner' && (
                            <>
                                <Link href="/pets" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                                    My Pets
                                </Link>
                                <Link href="/adoption" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                                    Adopt
                                </Link>
                                <Link href="/clinics" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                                    Clinics
                                </Link>
                                <Link href="/reminders" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                                    Reminders
                                </Link>
                            </>
                        )}

                        {user?.role === 'shelter_admin' && (
                            <>
                                <Link href="/adoption/manage" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                                    Manage Adoptions
                                </Link>
                                <Link href="/adoption/profile" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                                    Shelter Profile
                                </Link>
                            </>
                        )}

                        {user?.role === 'clinic_admin' && (
                            <>
                                <Link href="/clinic/profile" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                                    Clinic Profile
                                </Link>
                                <Link href="/appointments" className="text-darkTeal hover:text-warmOrange transition-colors font-medium">
                                    Appointments
                                </Link>
                            </>
                        )}
                    </div>

                    {/* User Menu */}
                    <div className="flex items-center space-x-4">
                        <div className="hidden md:block text-right">
                            <p className="text-sm font-medium text-darkTeal">{user?.full_name}</p>
                            <p className="text-xs text-darkTeal/60 capitalize">{user?.role.replace('_', ' ')}</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="btn-outline text-sm px-4 py-2"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
