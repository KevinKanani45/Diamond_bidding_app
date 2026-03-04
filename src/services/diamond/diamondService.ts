import { apiClient } from '../ApiClient';
import { Diamond } from '../../types';

class DiamondService {
    async getDiamonds(page: number = 1, limit: number = 10): Promise<{ diamonds: Diamond[], total: number }> {
        // Adjust the endpoint matching your backend
        return await apiClient.get<{ diamonds: Diamond[], total: number }>(`/diamonds?page=${page}&limit=${limit}`);
    }

    async getDiamond(id: string): Promise<Diamond> { // Renamed to match usage
        return await apiClient.get<Diamond>(`/diamonds/${id}`);
    }

    async deleteDiamond(id: string): Promise<void> {
        await apiClient.delete(`/diamonds/${id}`);
    }

    async createDiamond(diamondData: Partial<Diamond>): Promise<Diamond> {
        // Map frontend 'startingPrice' to backend 'base_price'
        const payload = {
            ...diamondData,
            base_price: diamondData.startingPrice || diamondData.base_price,
        };
        return await apiClient.post<Diamond>('/diamonds', payload);
    }

    async updateDiamond(id: string, diamondData: Partial<Diamond>): Promise<Diamond> {
        return await apiClient.put<Diamond>(`/diamonds/${id}`, diamondData);
    }


}

export const diamondService = new DiamondService();
