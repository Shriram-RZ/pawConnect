'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { clinicService } from '@/services/clinicService';
import { appointmentService } from '@/services/appointmentService';
import { format, parseISO } from 'date-fns';

export default function ClinicDashboard() {
    const { user } = useAuth();

    // Fetch clinic
    const { data: clinic, isLoading: isClinicLoading } = useQuery({
        queryKey: ['myClinic'],
        queryFn: clinicService.getMyClinic,
        enabled: user?.role === 'clinic_admin',
    });

    // Fetch appointments
    const { data: appointments, isLoading: isAppointmentsLoading } = useQuery({
        queryKey: ['appointments', clinic?.id],
        queryFn: () => appointmentService.getClinicAppointments(clinic!.id),
        enabled: !!clinic?.id,
    });

    const isLoading = isClinicLoading || isAppointmentsLoading;

    const todayAppointments = appointments?.filter(apt => {
        const today = new Date().toISOString().split('T')[0];
        return apt.appointment_date === today && apt.status !== 'cancelled';
    }) || [];

    const pendingRequests = appointments?.filter(apt => apt.status === 'pending') || [];

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            Welcome, {user?.full_name?.split(' ')[0] || 'Admin'}! 🏥
                        </h1>
                        <p className="text-darkTeal/70">Manage your clinic schedule and appointments</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6 mb-8">
                        <div className="card bg-gradient-to-br from-warmOrange/20 to-white border-none">
                            <h3 className="font-semibold text-darkTeal mb-2">Today's Appointments</h3>
                            <p className="text-4xl font-bold text-warmOrange">{todayAppointments.length}</p>
                        </div>
                        <div className="card bg-gradient-to-br from-softRed/20 to-white border-none">
                            <h3 className="font-semibold text-darkTeal mb-2">Pending Requests</h3>
                            <p className="text-4xl font-bold text-softRed">{pendingRequests.length}</p>
                        </div>
                        <div className="card bg-gradient-to-br from-darkTeal/10 to-white border-none">
                            <h3 className="font-semibold text-darkTeal mb-2">Total Doctors</h3>
                            <p className="text-4xl font-bold text-darkTeal">{clinic?.doctors?.length || 0}</p>
                        </div>
                        <div className="card bg-gradient-to-br from-goldenYellow/20 to-white border-none">
                            <h3 className="font-semibold text-darkTeal mb-2">Appointments (Total)</h3>
                            <p className="text-4xl font-bold text-darkTeal">{appointments?.length || 0}</p>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Appointments List */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-poppins font-bold text-darkTeal">Upcoming Schedule</h2>
                                <Link href="/appointments" className="text-warmOrange hover:underline font-medium">View All</Link>
                            </div>

                            {isLoading ? (
                                <div className="card py-12 text-center text-darkTeal/60">Loading schedule...</div>
                            ) : todayAppointments.length > 0 ? (
                                <div className="space-y-4">
                                    {todayAppointments.map(apt => (
                                        <div key={apt.id} className="card flex items-center gap-4">
                                            <div className="w-12 h-12 bg-warmOrange/10 rounded-full flex items-center justify-center text-xl">
                                                {apt.pet?.species === 'dog' ? '🐕' : '🐈'}
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-darkTeal">{apt.pet?.name}</h4>
                                                <p className="text-sm text-darkTeal/60">{apt.reason}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-darkTeal">{apt.appointment_time}</p>
                                                <p className="text-xs text-darkTeal/60 capitalize">{apt.status}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="card py-12 text-center">
                                    <div className="text-6xl mb-4">📅</div>
                                    <h3 className="text-xl font-semibold text-darkTeal mb-2">No appointments for today</h3>
                                    <p className="text-darkTeal/60">Your schedule is clear for today.</p>
                                </div>
                            )}
                        </div>

                        {/* Clinic Profile */}
                        <div>
                            <h2 className="text-2xl font-poppins font-bold text-darkTeal mb-6">Clinic Profile</h2>
                            <div className="card">
                                {isClinicLoading ? (
                                    <div className="py-8 text-center text-darkTeal/60 animate-pulse">Loading profile...</div>
                                ) : clinic ? (
                                    <>
                                        <div className="w-full h-32 bg-gray-100 rounded-xl mb-4 flex items-center justify-center text-4xl">🏥</div>
                                        <h3 className="text-xl font-bold text-darkTeal mb-1">{clinic.name}</h3>
                                        <p className="text-darkTeal/70 text-sm mb-4">{clinic.address}</p>

                                        <div className="space-y-3 mb-6">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-darkTeal/60">Doctors:</span>
                                                <span className="font-medium">{clinic.doctors?.length || 0}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-darkTeal/60">Phone:</span>
                                                <span className="font-medium">{clinic.phone_number}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-darkTeal/60">Status:</span>
                                                <span className="text-green-600 font-bold">Open</span>
                                            </div>
                                        </div>

                                        <button className="w-full btn-outline">Edit Profile</button>
                                    </>
                                ) : (
                                    <div className="py-8 text-center">
                                        <p className="text-darkTeal/60 mb-4">No clinic found</p>
                                        <Link href="/clinic/register" className="btn-primary">Register Clinic</Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
