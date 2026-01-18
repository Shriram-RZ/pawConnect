import api from '../lib/axios';
import { LoginCredentials, RegisterData, AuthResponse, User } from '../types';

export const authService = {
    // Register new user
    register: async (data: RegisterData): Promise<User> => {
        const response = await api.post<User>('/auth/register', data);
        return response.data;
    },

    // Login user
    login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/login', credentials);

        // Store token in localStorage
        if (response.data.access_token) {
            localStorage.setItem('access_token', response.data.access_token);
        }

        return response.data;
    },

    // Get current user profile
    getCurrentUser: async (): Promise<User> => {
        const response = await api.get<User>('/auth/me');

        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(response.data));

        return response.data;
    },

    // Logout
    logout: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
    },

    // Check if user is authenticated
    isAuthenticated: (): boolean => {
        if (typeof window === 'undefined') return false;
        return !!localStorage.getItem('access_token');
    },

    // Update user profile
    updateProfile: async (data: Partial<User>): Promise<User> => {
        const response = await api.put<User>('/auth/me', data);
        // Update stored user data
        localStorage.setItem('user', JSON.stringify(response.data));
        return response.data;
    },

    // Get stored user data
    getStoredUser: (): User | null => {
        const userData = localStorage.getItem('user');
        return userData ? JSON.parse(userData) : null;
    },
};
