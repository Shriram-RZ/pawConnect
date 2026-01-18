'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardNav from '@/components/DashboardNav';
import { useAuth } from '@/hooks/useAuth';
import { useAdoption } from '@/hooks/useAdoption';
import { useState } from 'react';
import { getImageUrl } from '@/utils/url';

export default function ManageAdoptionsPage() {
    const { user } = useAuth();
    const {
        myPets,
        shelterRequests,
        isLoadingRequests,
        approveRequest,
        rejectRequest
    } = useAdoption();
    const [filter, setFilter] = useState('all');

    const filteredRequests = shelterRequests?.filter(req => {
        if (filter === 'all') return true;
        return req.status === filter;
    }) || [];

    const stats = {
        pending: shelterRequests?.filter(r => r.status === 'pending').length || 0,
        approved: shelterRequests?.filter(r => r.status === 'approved').length || 0,
        total: myPets?.length || 0
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-cream">
                <DashboardNav />

                <div className="container mx-auto px-6 py-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-poppins font-bold text-darkTeal mb-2">
                            Manage Adoptions 🏠
                        </h1>
                        <p className="text-darkTeal/70">Review applications and manage your listed pets</p>
                    </div>

                    {/* Statistics */}
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        <div className="card bg-white border-l-4 border-warmOrange">
                            <h3 className="font-semibold text-darkTeal">Pending Reviews</h3>
                            <p className="text-3xl font-bold text-warmOrange">{stats.pending}</p>
                        </div>
                        <div className="card bg-white border-l-4 border-green-500">
                            <h3 className="font-semibold text-darkTeal">Approved</h3>
                            <p className="text-3xl font-bold text-green-600">{stats.approved}</p>
                        </div>
                        <div className="card bg-white border-l-4 border-softRed">
                            <h3 className="font-semibold text-darkTeal">Total Listed</h3>
                            <p className="text-3xl font-bold text-softRed">{stats.total}</p>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Adoption Requests List */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-poppins font-bold text-darkTeal">Incoming Requests</h2>
                                <select
                                    className="input-field w-auto py-1 px-3"
                                    value={filter}
                                    onChange={(e) => setFilter(e.target.value)}
                                >
                                    <option value="all">All Requests</option>
                                    <option value="pending">Pending</option>
                                    <option value="approved">Approved</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                            </div>

                            <div className="space-y-4">
                                {isLoadingRequests ? (
                                    <div className="text-center py-8">Loading requests...</div>
                                ) : filteredRequests.length > 0 ? (
                                    filteredRequests.map((request) => (
                                        <div key={request.id} className="card flex flex-col md:flex-row items-start md:items-center justify-between p-4 gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-bold text-darkTeal text-lg">
                                                        {request.adoption_pet?.name || 'Unknown Pet'}
                                                    </span>
                                                    <span className="text-sm px-2 py-0.5 bg-gray-100 rounded text-darkTeal/70">
                                                        #{request.adoption_pet_id}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-darkTeal/80 mb-1">
                                                    Applicant: <span className="font-medium">{request.requester?.full_name || 'Unknown User'}</span>
                                                </p>
                                                {request.message && (
                                                    <p className="text-sm italic text-gray-500 mb-1">"{request.message}"</p>
                                                )}
                                                <p className="text-xs text-darkTeal/50">
                                                    Applied on {new Date(request.created_at).toLocaleDateString()}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                                    request.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                        'bg-red-100 text-red-700'
                                                    }`}>
                                                    {request.status}
                                                </span>
                                                {request.status === 'pending' && (
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => approveRequest(request.id)}
                                                            className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                                                            title="Approve"
                                                        >
                                                            ✅
                                                        </button>
                                                        <button
                                                            onClick={() => rejectRequest(request.id)}
                                                            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                                                            title="Reject"
                                                        >
                                                            ❌
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
                                        <p className="text-darkTeal/60">No requests found</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Actions / Info */}
                        <div className="space-y-6">
                            <div className="card bg-darkTeal text-white">
                                <h3 className="text-xl font-bold mb-2">Tips for Admin</h3>
                                <ul className="list-disc list-inside space-y-2 text-white/80 text-sm">
                                    <li>Review applications promptly</li>
                                    <li>Check applicant history</li>
                                    <li>Schedule meet-and-greets</li>
                                    <li>Update pet status regularly</li>
                                </ul>
                            </div>

                            <div className="card">
                                <h3 className="font-bold text-darkTeal mb-4">Your Listings</h3>
                                <div className="space-y-3 max-h-64 overflow-y-auto">
                                    {myPets?.slice(0, 5).map(pet => (
                                        <div key={pet.id} className="flex items-center gap-3 p-2 hover:bg-cream rounded-lg cursor-pointer">
                                            <div className="w-8 h-8 rounded-full bg-warmOrange/20 flex items-center justify-center overflow-hidden">
                                                {pet.profile_image_url ? (
                                                    <img src={getImageUrl(pet.profile_image_url)} alt={pet.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <span>{pet.species === 'dog' ? '🐕' : '🐈'}</span>
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-darkTeal truncate">{pet.name}</p>
                                                <p className="text-xs text-darkTeal/60">{pet.adoption_status}</p>
                                            </div>
                                            <div className={`w-2 h-2 rounded-full ${pet.adoption_status === 'available' ? 'bg-green-500' :
                                                pet.adoption_status === 'adopted' ? 'bg-gray-400' : 'bg-yellow-500'
                                                }`}></div>
                                        </div>
                                    ))}
                                    {(!myPets || myPets.length === 0) && (
                                        <p className="text-sm text-darkTeal/50 text-center py-2">No active listings</p>
                                    )}
                                </div>
                                <button className="w-full btn-outline mt-4 text-sm">View All Listings</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
