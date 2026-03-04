import { apiClient } from '../ApiClient';
import { Bid } from '../../types';

class BidService {
    async placeBid(bidId: string, amount: number): Promise<Bid> {
        return await apiClient.post<Bid>(`/bids/${bidId}/place`, { bid_amount: amount });
    }

    async getBids(diamondId: string): Promise<Bid[]> { // Renamed to match usage
        return await apiClient.get<Bid[]>(`/diamonds/${diamondId}/bids`);
    }

    async getMyBids(): Promise<Bid[]> { // Renamed to match usage
        return await apiClient.get<Bid[]>('/bids/my-bids');
    }

    async createAuction(data: { diamond_id: string; base_bid_price: number; start_time: string; end_time: string; status?: 'active' | 'draft' }): Promise<Bid> {
        return await apiClient.post<Bid>('/bids', data);
    }

    async getAllAuctions(): Promise<Bid[]> { // Admin view
        const response = await apiClient.get<{ data: Bid[] }>('/bids');
        return response.data;
    }

    async activateAuction(bidId: string): Promise<Bid> {
        const response = await apiClient.patch<{ data: Bid }>(`/bids/${bidId}/activate`);
        return response.data;
    }

    async closeAuction(bidId: string): Promise<Bid> {
        const response = await apiClient.patch<{ data: Bid }>(`/bids/${bidId}/close`);
        return response.data;
    }
}

export const bidService = new BidService();
