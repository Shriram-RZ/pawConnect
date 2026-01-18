'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAuth } from '@/hooks/useAuth';
import { usePets } from '@/hooks/usePets';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { appointmentService } from '@/services/appointmentService';
import { aiService } from '@/services/aiService';
import { format, parseISO } from 'date-fns';
import { getImageUrl } from '@/utils/url';

export default function DashboardPage() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            // Redirect based on role
            if (user.role === 'pet_owner') {
                // Stay on this page
            } else if (user.role === 'shelter_admin') {
                router.push('/dashboard/shelter');
            } else if (user.role === 'clinic_admin') {
                router.push('/dashboard/clinic');
            }
        }
    }, [user, router]);

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    {/* Welcome Section */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            Welcome back, {user?.full_name}! 👋
                        </h1>
                        <p className="text-darkTeal/70">Here's what's happening with your pets today</p>
                    </div>

                    {user?.role === 'pet_owner' && <PetOwnerDashboard userId={user.id} />}
                </div>
            </div>
        </ProtectedRoute>
    );
}

function PetOwnerDashboard({ userId }: { userId: number }) {
    const { pets, isLoading } = usePets(userId);

    return (
        <div className="space-y-8">
            {/* Quick Actions */}
            <div className="grid md:grid-cols-4 gap-4">
                <Link href="/pets/add" className="card text-center group hover:scale-105 transition-transform cursor-pointer">
                    <div className="text-5xl mb-3">➕</div>
                    <h3 className="font-poppins font-semibold text-darkTeal">Add Pet</h3>
                </Link>

                <Link href="/adoption" className="card text-center group hover:scale-105 transition-transform cursor-pointer">
                    <div className="text-5xl mb-3">🏠</div>
                    <h3 className="font-poppins font-semibold text-darkTeal">Adopt a Pet</h3>
                </Link>

                <Link href="/clinics" className="card text-center group hover:scale-105 transition-transform cursor-pointer">
                    <div className="text-5xl mb-3">🏥</div>
                    <h3 className="font-poppins font-semibold text-darkTeal">Find Clinics</h3>
                </Link>

                <Link href="/reminders" className="card text-center group hover:scale-105 transition-transform cursor-pointer">
                    <div className="text-5xl mb-3">⏰</div>
                    <h3 className="font-poppins font-semibold text-darkTeal">Reminders</h3>
                </Link>
            </div>

            {/* My Pets Section */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-poppins font-bold text-darkTeal">My Pets</h2>
                    <Link href="/pets" className="text-warmOrange hover:underline font-medium">
                        View All →
                    </Link>
                </div>

                {isLoading ? (
                    <div className="grid md:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="card animate-pulse">
                                <div className="bg-gray-200 h-48 rounded-xl mb-4"></div>
                                <div className="bg-gray-200 h-6 rounded mb-2"></div>
                                <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                            </div>
                        ))}
                    </div>
                ) : pets && pets.length > 0 ? (
                    <div className="grid md:grid-cols-3 gap-6">
                        {pets.slice(0, 3).map((pet) => (
                            <Link key={pet.id} href={`/pets/${pet.id}`} className="card group hover:scale-105 transition-transform cursor-pointer">
                                <div className="bg-gradient-to-br from-warmOrange to-softRed rounded-xl h-48 flex items-center justify-center mb-4 overflow-hidden">
                                    {pet.profile_image_url ? (
                                        <img src={getImageUrl(pet.profile_image_url)} alt={pet.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-8xl">
                                            {pet.species === 'dog' ? '🐕' : pet.species === 'cat' ? '🐈' : '🐾'}
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-1">{pet.name}</h3>
                                <p className="text-darkTeal/70 text-sm capitalize">{pet.breed} • {Math.floor(pet.age / 12)} years old</p>
                                <div className="mt-3">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${pet.vaccination_status === 'up_to_date'
                                        ? 'bg-green-100 text-green-700'
                                        : pet.vaccination_status === 'pending'
                                            ? 'bg-yellow-100 text-yellow-700'
                                            : 'bg-red-100 text-red-700'
                                        }`}>
                                        {pet.vaccination_status.replace('_', ' ')}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="card text-center py-12">
                        <div className="text-6xl mb-4">🐾</div>
                        <h3 className="text-xl font-poppins font-semibold text-darkTeal mb-2">No pets yet</h3>
                        <p className="text-darkTeal/70 mb-6">Add your first pet to get started!</p>
                        <Link href="/pets/add" className="btn-primary inline-block">
                            Add Your First Pet
                        </Link>
                    </div>
                )}
            </div>

            {/* My Appointments & Stats Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Stats */}
                <div className="grid md:grid-cols-2 gap-6 h-fit">
                    <div className="card bg-gradient-to-br from-warmOrange/10 to-warmOrange/5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-darkTeal/70 text-sm mb-1">Total Pets</p>
                                <p className="text-3xl font-poppins font-bold text-darkTeal">{pets?.length || 0}</p>
                            </div>
                            <div className="text-5xl opacity-50">🐾</div>
                        </div>
                    </div>

                    <div className="card bg-gradient-to-br from-softRed/10 to-softRed/5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-darkTeal/70 text-sm mb-1">Upcoming Reminders</p>
                                <p className="text-3xl font-poppins font-bold text-darkTeal">0</p>
                            </div>
                            <div className="text-5xl opacity-50">⏰</div>
                        </div>
                    </div>

                    <div className="card bg-gradient-to-br from-goldenYellow/10 to-goldenYellow/5 col-span-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-darkTeal/70 text-sm mb-1">AI Suggestions</p>
                                <p className="text-3xl font-poppins font-bold text-darkTeal">
                                    <AISuggestionsCount />
                                </p>
                            </div>
                            <div className="text-5xl opacity-50">🤖</div>
                        </div>
                    </div>
                </div>

                {/* Appointments List */}
                <AppointmentsList userId={userId} />
            </div>
        </div>
    );
}

function AppointmentsList({ userId }: { userId: number }) {
    const { data: appointments, isLoading } = useQuery({
        queryKey: ['appointments', userId],
        queryFn: () => appointmentService.getUserAppointments(userId),
    });

    const upcomingAppointments = appointments?.filter((apt: any) =>
        apt.status !== 'cancelled' && apt.status !== 'completed' && apt.status !== 'no_show'
    ).sort((a: any, b: any) => new Date(a.appointment_date).getTime() - new Date(b.appointment_date).getTime()) || [];

    return (
        <div className="card h-full">
            <h2 className="text-2xl font-poppins font-bold text-darkTeal mb-4">📅 Upcoming Appointments</h2>

            {isLoading ? (
                <div className="space-y-4">
                    {[1, 2].map(i => <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse"></div>)}
                </div>
            ) : upcomingAppointments.length > 0 ? (
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                    {upcomingAppointments.map((apt: any) => (
                        <div key={apt.id} className="flex items-center gap-4 p-3 bg-cream/50 rounded-xl border border-gray-100">
                            <div className="flex-col flex items-center justify-center w-14 h-14 bg-white rounded-lg shadow-sm text-darkTeal">
                                <span className="text-xs font-bold uppercase">{format(parseISO(apt.appointment_date), 'MMM')}</span>
                                <span className="text-xl font-bold">{format(parseISO(apt.appointment_date), 'dd')}</span>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-darkTeal">{apt.clinic?.name || 'Clinic Visit'}</h4>
                                <p className="text-xs text-darkTeal/60">{apt.appointment_time} • {apt.reason}</p>
                            </div>
                            <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-lg capitalize">
                                {apt.status}
                            </span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-8 text-darkTeal/60">
                    <p>No upcoming appointments</p>
                    <Link href="/clinics" className="text-warmOrange text-sm font-medium hover:underline mt-2 inline-block">
                        Book Now →
                    </Link>
                </div>
            )}
        </div>
    );
}

function AISuggestionsCount() {
    const { data: suggestions } = useQuery({
        queryKey: ['aiSuggestions'],
        queryFn: () => aiService.getMySuggestions(),
    });

    return <>{suggestions?.length || 0}</>;
}
