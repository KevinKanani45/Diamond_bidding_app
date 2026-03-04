import * as fc from 'fast-check';
import { TokenStorage } from '../TokenStorage';
import { User } from '../../types';
import * as SecureStore from 'expo-secure-store';

// Mock Expo SecureStore
jest.mock('expo-secure-store');
const mockSecureStore = SecureStore as jest.Mocked<typeof SecureStore>;

describe('TokenStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Feature: diamond-bidding-mobile, Property 1: Authentication Token Round Trip
  describe('Property 1: Authentication Token Round Trip', () => {
    it('should store and retrieve JWT tokens for any valid token format', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 10 }), // Generate random token strings
          async (token) => {
            // Mock successful storage and retrieval
            mockSecureStore.setItemAsync.mockResolvedValue(undefined);
            mockSecureStore.getItemAsync.mockResolvedValue(token);

            // Store the token
            await TokenStorage.storeToken(token);

            // Retrieve the token
            const retrievedToken = await TokenStorage.getToken();

            // Verify the token round trip
            expect(retrievedToken).toBe(token);
            expect(mockSecureStore.setItemAsync).toHaveBeenCalledWith('jwt_token', token);
            expect(mockSecureStore.getItemAsync).toHaveBeenCalledWith('jwt_token');
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should store and retrieve user data for any valid user object', async () => {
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
            const userJson = JSON.stringify(user);
            
            // Mock successful storage and retrieval
            mockSecureStore.setItemAsync.mockResolvedValue(undefined);
            mockSecureStore.getItemAsync.mockResolvedValue(userJson);

            // Store the user
            await TokenStorage.storeUser(user);

            // Retrieve the user
            const retrievedUser = await TokenStorage.getUser();

            // Verify the user round trip
            expect(retrievedUser).toEqual(user);
            expect(mockSecureStore.setItemAsync).toHaveBeenCalledWith('user_data', userJson);
            expect(mockSecureStore.getItemAsync).toHaveBeenCalledWith('user_data');
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should store and retrieve complete auth data atomically', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 10 }),
          fc.record({
            id: fc.string({ minLength: 1 }),
            username: fc.string({ minLength: 1 }),
            email: fc.emailAddress(),
            role: fc.constantFrom('admin' as const, 'user' as const),
            createdAt: fc.date().map(d => d.toISOString()),
            updatedAt: fc.date().map(d => d.toISOString()),
          }),
          async (token: string, user: User) => {
            const userJson = JSON.stringify(user);
            
            // Mock successful storage and retrieval
            mockSecureStore.setItemAsync.mockResolvedValue(undefined);
            mockSecureStore.getItemAsync
              .mockResolvedValueOnce(token) // First call for token
              .mockResolvedValueOnce(userJson); // Second call for user

            // Store auth data atomically
            await TokenStorage.storeAuthData(token, user);

            // Retrieve auth data
            const { token: retrievedToken, user: retrievedUser } = await TokenStorage.getAuthData();

            // Verify both token and user are stored and retrieved correctly
            expect(retrievedToken).toBe(token);
            expect(retrievedUser).toEqual(user);
            
            // Verify both storage calls were made
            expect(mockSecureStore.setItemAsync).toHaveBeenCalledWith('jwt_token', token);
            expect(mockSecureStore.setItemAsync).toHaveBeenCalledWith('user_data', userJson);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Unit tests for specific scenarios
  describe('Unit Tests', () => {
    it('should handle storage errors gracefully', async () => {
      const token = 'test-token';
      mockSecureStore.setItemAsync.mockRejectedValue(new Error('Storage failed'));

      await expect(TokenStorage.storeToken(token)).rejects.toThrow('Failed to store authentication token');
    });

    it('should return null when token does not exist', async () => {
      mockSecureStore.getItemAsync.mockResolvedValue(null);

      const token = await TokenStorage.getToken();
      expect(token).toBeNull();
    });

    it('should handle retrieval errors gracefully', async () => {
      mockSecureStore.getItemAsync.mockRejectedValue(new Error('Retrieval failed'));

      const token = await TokenStorage.getToken();
      expect(token).toBeNull();
    });

    it('should clear all auth data without throwing errors', async () => {
      mockSecureStore.deleteItemAsync.mockResolvedValue(undefined);

      await expect(TokenStorage.clearAll()).resolves.not.toThrow();
      
      expect(mockSecureStore.deleteItemAsync).toHaveBeenCalledWith('jwt_token');
      expect(mockSecureStore.deleteItemAsync).toHaveBeenCalledWith('user_data');
    });

    it('should handle clearing errors gracefully', async () => {
      mockSecureStore.deleteItemAsync.mockRejectedValue(new Error('Clear failed'));

      // Should not throw even if clearing fails
      await expect(TokenStorage.clearAll()).resolves.not.toThrow();
    });

    it('should check auth data existence correctly', async () => {
      // Test when token exists
      mockSecureStore.getItemAsync.mockResolvedValue('some-token');
      expect(await TokenStorage.hasAuthData()).toBe(true);

      // Test when token doesn't exist
      mockSecureStore.getItemAsync.mockResolvedValue(null);
      expect(await TokenStorage.hasAuthData()).toBe(false);

      // Test when retrieval fails
      mockSecureStore.getItemAsync.mockRejectedValue(new Error('Failed'));
      expect(await TokenStorage.hasAuthData()).toBe(false);
    });
  });
});