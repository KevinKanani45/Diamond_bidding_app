import { apiClient } from '../ApiClient';
import { User } from '../../types';

class UserService {
    async getProfile(): Promise<User> {
        return await apiClient.get<User>('/users/profile');
    }

    async getAllUsers(): Promise<User[]> {
        const response = await apiClient.get<{ data: User[] }>('/users');
        return response.data;
    }

    async updateUser(id: string, userData: Partial<User>): Promise<User> {
        return await apiClient.put<User>(`/users/${id}`, userData);
    }

    async createUser(userData: Partial<User>): Promise<User> {
        return await apiClient.post<User>('/users', userData);
    }
}

export const userService = new UserService();
