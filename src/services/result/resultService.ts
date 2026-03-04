import { apiClient } from '../ApiClient';
import { AuctionResult } from '../../types';

class ResultService {
    async getResults(): Promise<AuctionResult[]> {
        return await apiClient.get<AuctionResult[]>('/results');
    }

    async getResultById(id: string): Promise<AuctionResult> {
        return await apiClient.get<AuctionResult>(`/results/${id}`);
    }

    async declareResult(diamondId: string): Promise<void> {
        await apiClient.post(`/results/${diamondId}/declare`); // Fixed endpoint syntax based on routes
    }

    async getBidsForResult(bidId: string): Promise<any[]> {
        const response = await apiClient.get<{ data: any[] }>(`/results/${bidId}/bids`);
        return response.data;
    }
}

export const resultService = new ResultService();
