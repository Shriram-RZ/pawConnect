// User types
export type UserRole = 'pet_owner' | 'shelter_admin' | 'clinic_admin' | 'system_admin';

export interface User {
    id: number;
    email: string;
    full_name: string;
    role: UserRole;
    phone_number?: string;
    latitude?: number;
    longitude?: number;
    is_active: boolean;
    is_verified: boolean;
    created_at: string;
    updated_at: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    full_name: string;
    role: UserRole;
    phone_number?: string;
    latitude?: number;
    longitude?: number;
}

export interface AuthResponse {
    access_token: string;
    token_type: string;
}

// Pet types
export type Species = 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
export type Gender = 'male' | 'female';
export type VaccinationStatus = 'up_to_date' | 'pending' | 'overdue' | 'not_vaccinated';

export interface Pet {
    id: number;
    user_id: number;
    name: string;
    species: Species;
    breed: string;
    age: number; // in months
    gender: Gender;
    weight: number; // in kg
    vaccination_status: VaccinationStatus;
    medical_history?: string;
    profile_image_url?: string;
    created_at: string;
    updated_at: string;
}

export interface PetFormData {
    name: string;
    species: Species;
    breed: string;
    age: number;
    gender: Gender;
    weight: number;
    vaccination_status: VaccinationStatus;
    medical_history?: string;
    profile_image_url?: string;
}

// Adoption types
export type AdoptionStatus = 'available' | 'pending' | 'adopted';
export type AdoptionRequestStatus = 'pending' | 'approved' | 'rejected';

export interface AdoptionPet {
    id: number;
    user_id: number;
    pet_id?: number;
    name: string;
    species: string;
    breed: string;
    age: number;
    gender: string;
    description?: string;
    latitude: number;
    longitude: number;
    location_name: string;
    profile_image_url?: string;
    adoption_status: AdoptionStatus;
    created_at: string;
    updated_at: string;
    distance_km?: number; // For nearby search
}

export interface AdoptionRequest {
    id: number;
    adoption_pet_id: number;
    requester_id: number;
    adoption_pet: AdoptionPet;
    requester: User;
    status: AdoptionRequestStatus;
    message?: string;
    created_at: string;
    updated_at: string;
}

// Clinic types
export interface Doctor {
    id: number;
    clinic_id: number;
    name: string;
    specialization?: string;
    phone_number?: string;
    email?: string;
    available_days?: string[];
    created_at: string;
    updated_at: string;
}

export interface Clinic {
    id: number;
    admin_id: number;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    phone_number: string;
    email: string;
    description?: string;
    opening_hours?: Record<string, string>;
    doctors: Doctor[];
    created_at: string;
    updated_at: string;
    distance_km?: number; // For nearby search
}

// Appointment types
export type AppointmentStatus = 'pending' | 'confirmed' | 'scheduled' | 'completed' | 'cancelled' | 'no_show';

export interface Appointment {
    id: number;
    user_id: number;
    clinic_id: number;
    doctor_id?: number;
    pet_id: number;
    appointment_date: string; // ISO date
    appointment_time: string; // HH:MM format
    reason: string;
    notes?: string;
    status: AppointmentStatus;
    created_at: string;
    updated_at: string;
    pet?: Pet;
    user?: User;
}

export interface AppointmentFormData {
    clinic_id: number;
    doctor_id?: number;
    pet_id: number;
    appointment_date: string;
    appointment_time: string;
    reason: string;
    notes?: string;
}

// AI Suggestion types
export type SuggestionType = 'health' | 'diet' | 'exercise' | 'vaccination';
export type Priority = 'low' | 'medium' | 'high';

export interface AISuggestion {
    id: number;
    pet_id: number;
    suggestion_type: SuggestionType;
    content: string;
    priority: Priority;
    is_read: boolean;
    created_at: string;
}

// Reminder types
export type ReminderType = 'vaccination' | 'checkup' | 'medication' | 'grooming' | 'other';

export interface Reminder {
    id: number;
    user_id: number;
    pet_id?: number;
    reminder_type: ReminderType;
    title: string;
    description?: string;
    reminder_date: string; // ISO datetime
    is_sent: boolean;
    is_completed: boolean;
    created_at: string;
    updated_at: string;
}

export interface ReminderFormData {
    pet_id?: number;
    reminder_type: ReminderType;
    title: string;
    description?: string;
    reminder_date: string;
}
