import { apiClient } from '../ApiClient';
import * as SecureStore from 'expo-secure-store';
import { AuthResponse, LoginCredentials, User } from '../../types';

class AuthService {
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
        if (response.data?.token) {
            await SecureStore.setItemAsync('jwt_token', response.data.token);
            // Assuming the backend returns the user object along with the token
            // If not, we might need to fetch the user profile separately
        }
        return response;
    }

    async logout(): Promise<void> {
        await SecureStore.deleteItemAsync('jwt_token');
        // Optional: Call backend logout endpoint if it exists
    }

    async getCurrentUser(): Promise<User> {
        return await apiClient.get<User>('/auth/me');
    }

    async isAuthenticated(): Promise<boolean> {
        const token = await SecureStore.getItemAsync('jwt_token');
        return !!token;
    }
}

export const authService = new AuthService();
