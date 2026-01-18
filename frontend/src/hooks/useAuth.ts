import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/authService';
import { LoginCredentials, RegisterData, User } from '../types';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export const useAuth = () => {
    const queryClient = useQueryClient();
    const router = useRouter();

    // Get current user query
    const { data: user, isLoading, error } = useQuery<User>({
        queryKey: ['currentUser'],
        queryFn: authService.getCurrentUser,
        enabled: authService.isAuthenticated(),
        retry: false,
    });

    // Login mutation
    const loginMutation = useMutation({
        mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
        onSuccess: async () => {
            // Fetch user data after login
            await queryClient.invalidateQueries({ queryKey: ['currentUser'] });
            toast.success('Login successful!');
            router.push('/dashboard');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Login failed');
        },
    });

    // Register mutation
    const registerMutation = useMutation({
        mutationFn: (data: RegisterData) => authService.register(data),
        onSuccess: async (_, variables) => {
            toast.success('Registration successful! Please login.');
            // Auto-login after registration
            await loginMutation.mutateAsync({
                email: variables.email,
                password: variables.password,
            });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || 'Registration failed');
        },
    });

    // Logout function
    const logout = () => {
        authService.logout();
        queryClient.clear();
        toast.success('Logged out successfully');
        router.push('/auth/login');
    };

    return {
        user,
        isLoading,
        isAuthenticated: authService.isAuthenticated(),
        login: loginMutation.mutate,
        register: registerMutation.mutate,
        logout,
        isLoginLoading: loginMutation.isPending,
        isRegisterLoading: registerMutation.isPending,
    };
};
