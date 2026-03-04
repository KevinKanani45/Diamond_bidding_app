import * as fc from 'fast-check';
import { User } from '../../types';

// Mock Expo SecureStore
const mockSetItemAsync = jest.fn();
const mockGetItemAsync = jest.fn();
const mockDeleteItemAsync = jest.fn();

jest.mock('expo-secure-store', () => ({
  setItemAsync: mockSetItemAsync,
  getItemAsync: mockGetItemAsync,
  deleteItemAsync: mockDeleteItemAsync,
}));

// Import TokenStorage after mocking
import { TokenStorage } from '../../services/TokenStorage';

describe('Logout Token Cleanup', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Feature: diamond-bidding-mobile, Property 3: Logout Token Cleanup
  describe('Property 3: Logout Token Cleanup', () => {
    it('should clear all authentication data for any authenticated user session', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 10 }), // Generate random token
          fc.record({
            id: fc.string({ minLength: 1 }),
            username: fc.string({ minLength: 1 }),
            email: fc.emailAddress(),
            role: fc.constantFrom('admin' as const, 'user' as const),
            createdAt: fc.date().map(d => d.toISOString()),
            updatedAt: fc.date().map(d => d.toISOString()),
          }),
          async (token: string, user: User) => {
            // Mock successful storage operations
            mockSetItemAsync.mockResolvedValue(undefined);
            mockDeleteItemAsync.mockResolvedValue(undefined);

            // First store the auth data (simulating an authenticated session)
            await TokenStorage.storeAuthData(token, user);

            // Verify data was stored
            expect(mockSetItemAsync).toHaveBeenCalledWith('jwt_token', token);
            expect(mockSetItemAsync).toHaveBeenCalledWith('user_data', JSON.stringify(user));

            // Now clear all auth data (simulating logout)
            await TokenStorage.clearAll();

            // Verify that both token and user data were cleared
            expect(mockDeleteItemAsync).toHaveBeenCalledWith('jwt_token');
            expect(mockDeleteItemAsync).toHaveBeenCalledWith('user_data');
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle storage clearing failures gracefully for any token', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 10 }),
          async (token: string) => {
            // Mock storage clearing failure
            mockDeleteItemAsync.mockRejectedValue(new Error('Storage clear failed'));

            // clearAll should not throw even when storage operations fail
            await expect(TokenStorage.clearAll()).resolves.not.toThrow();

            // Verify that clearing was attempted
            expect(mockDeleteItemAsync).toHaveBeenCalledWith('jwt_token');
            expect(mockDeleteItemAsync).toHaveBeenCalledWith('user_data');
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should completely remove authentication state for any user data', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.record({
            id: fc.string({ minLength: 1 }),
            username: fc.string({ minLength: 1 }),
            email: fc.emailAddress(),
            role: fc.constantFrom('admin' as const, 'user' as const),
            createdAt: fc.date().map(d => d.toISOString()),
            updatedAt: fc.date().map(d => d.toISOString()),
          }),
          async (user: User) => {
            // Mock successful operations
            mockSetItemAsync.mockResolvedValue(undefined);
            mockDeleteItemAsync.mockResolvedValue(undefined);
            mockGetItemAsync.mockResolvedValue(null); // After clearing, should return null

            // Store user data
            await TokenStorage.storeUser(user);
            expect(mockSetItemAsync).toHaveBeenCalledWith('user_data', JSON.stringify(user));

            // Clear user data
            await TokenStorage.clearUser();
            expect(mockDeleteItemAsync).toHaveBeenCalledWith('user_data');

            // Verify data is gone by attempting to retrieve it
            const retrievedUser = await TokenStorage.getUser();
            expect(retrievedUser).toBeNull();
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Unit tests for specific scenarios
  describe('Unit Tests', () => {
    it('should call deleteItemAsync for both token and user data', async () => {
      mockDeleteItemAsync.mockResolvedValue(undefined);
      
      await TokenStorage.clearAll();
      
      expect(mockDeleteItemAsync).toHaveBeenCalledWith('jwt_token');
      expect(mockDeleteItemAsync).toHaveBeenCalledWith('user_data');
      expect(mockDeleteItemAsync).toHaveBeenCalledTimes(2);
    });

    it('should not throw when individual clear operations fail', async () => {
      mockDeleteItemAsync.mockRejectedValue(new Error('Clear failed'));

      await expect(TokenStorage.clearToken()).resolves.not.toThrow();
      await expect(TokenStorage.clearUser()).resolves.not.toThrow();
      await expect(TokenStorage.clearAll()).resolves.not.toThrow();
    });

    it('should handle partial clearing failures gracefully', async () => {
      // Mock token clearing success but user clearing failure
      mockDeleteItemAsync
        .mockResolvedValueOnce(undefined) // First call (token) succeeds
        .mockRejectedValueOnce(new Error('User clear failed')); // Second call (user) fails

      // Should still complete without throwing
      await expect(TokenStorage.clearAll()).resolves.not.toThrow();
      
      expect(mockDeleteItemAsync).toHaveBeenCalledTimes(2);
    });
  });
});