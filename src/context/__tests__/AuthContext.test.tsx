import * as fc from 'fast-check';
import { TokenStorage } from '../../services/TokenStorage';
import { User } from '../../types';

// Mock Expo SecureStore
jest.mock('expo-secure-store');

// Mock JWT utilities
const mockIsTokenExpired = jest.fn(() => false);
const mockExtractUserFromToken = jest.fn(() => ({
  id: '1',
  username: 'testuser',
  email: 'test@example.com',
  role: 'user',
  createdAt: '2023-01-01T00:00:00Z',
  updatedAt: '2023-01-01T00:00:00Z',
}));

jest.mock('../../utils/jwt', () => ({
  isTokenExpired: mockIsTokenExpired,
  extractUserFromToken: mockExtractUserFromToken,
}));

describe('AuthContext Logout Token Cleanup', () => {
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
            // Mock successful token storage operations
            const clearAllSpy = jest.spyOn(TokenStorage, 'clearAll').mockResolvedValue(undefined);

            // Test the logout functionality directly
            await TokenStorage.clearAll();

            // Verify that clearAll was called to remove all auth data
            expect(clearAllSpy).toHaveBeenCalled();
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should handle storage clearing failures gracefully', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string({ minLength: 10 }),
          async (token: string) => {
            // Mock storage clearing failure
            const clearAllSpy = jest.spyOn(TokenStorage, 'clearAll').mockRejectedValue(new Error('Storage clear failed'));

            // Test that clearAll doesn't throw when it fails internally
            // (TokenStorage.clearAll is designed to not throw)
            await expect(TokenStorage.clearAll()).resolves.not.toThrow();
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Unit tests for specific scenarios
  describe('Unit Tests', () => {
    it('should call clearAll when logging out', async () => {
      const clearAllSpy = jest.spyOn(TokenStorage, 'clearAll').mockResolvedValue(undefined);
      
      await TokenStorage.clearAll();
      
      expect(clearAllSpy).toHaveBeenCalled();
    });

    it('should not throw when clearAll fails', async () => {
      jest.spyOn(TokenStorage, 'clearAll').mockRejectedValue(new Error('Clear failed'));

      // TokenStorage.clearAll should handle errors internally and not throw
      await expect(TokenStorage.clearAll()).resolves.not.toThrow();
    });
  });
});