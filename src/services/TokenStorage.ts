import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '../constants/config';
import { User } from '../types';

/**
 * Secure token storage service using Expo SecureStore
 * Handles JWT token and user data persistence
 */
export class TokenStorage {
  /**
   * Store JWT token securely
   */
  static async storeToken(token: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(STORAGE_KEYS.JWT_TOKEN, token);
    } catch (error) {
      console.error('Error storing token:', error);
      throw new Error('Failed to store authentication token');
    }
  }

  /**
   * Retrieve JWT token from secure storage
   */
  static async getToken(): Promise<string | null> {
    try {
      const token = await SecureStore.getItemAsync(STORAGE_KEYS.JWT_TOKEN);
      return token;
    } catch (error) {
      console.error('Error retrieving token:', error);
      // Don't throw error for retrieval failures, just return null
      return null;
    }
  }

  /**
   * Store user data securely
   */
  static async storeUser(user: User): Promise<void> {
    try {
      const userJson = JSON.stringify(user);
      await SecureStore.setItemAsync(STORAGE_KEYS.USER_DATA, userJson);
    } catch (error) {
      console.error('Error storing user data:', error);
      throw new Error('Failed to store user data');
    }
  }

  /**
   * Retrieve user data from secure storage
   */
  static async getUser(): Promise<User | null> {
    try {
      const userJson = await SecureStore.getItemAsync(STORAGE_KEYS.USER_DATA);
      if (!userJson) {
        return null;
      }
      
      const user = JSON.parse(userJson) as User;
      return user;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      // Don't throw error for retrieval failures, just return null
      return null;
    }
  }

  /**
   * Clear JWT token from secure storage
   */
  static async clearToken(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.JWT_TOKEN);
    } catch (error) {
      console.error('Error clearing token:', error);
      // Don't throw error for clearing failures in logout scenarios
      // The token might not exist or storage might be unavailable
    }
  }

  /**
   * Clear user data from secure storage
   */
  static async clearUser(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.USER_DATA);
    } catch (error) {
      console.error('Error clearing user data:', error);
      // Don't throw error for clearing failures in logout scenarios
    }
  }

  /**
   * Clear all authentication data from secure storage
   */
  static async clearAll(): Promise<void> {
    try {
      await Promise.all([
        TokenStorage.clearToken(),
        TokenStorage.clearUser(),
      ]);
    } catch (error) {
      console.error('Error clearing all auth data:', error);
      // Don't throw error for clearing failures in logout scenarios
    }
  }

  /**
   * Check if authentication data exists in storage
   */
  static async hasAuthData(): Promise<boolean> {
    try {
      const token = await TokenStorage.getToken();
      return !!token;
    } catch (error) {
      console.error('Error checking auth data:', error);
      return false;
    }
  }

  /**
   * Store both token and user data atomically
   */
  static async storeAuthData(token: string, user: User): Promise<void> {
    try {
      await Promise.all([
        TokenStorage.storeToken(token),
        TokenStorage.storeUser(user),
      ]);
    } catch (error) {
      // If storing fails, try to clean up any partial data
      await TokenStorage.clearAll();
      throw error;
    }
  }

  /**
   * Retrieve both token and user data
   */
  static async getAuthData(): Promise<{ token: string | null; user: User | null }> {
    try {
      const [token, user] = await Promise.all([
        TokenStorage.getToken(),
        TokenStorage.getUser(),
      ]);

      return { token, user };
    } catch (error) {
      console.error('Error retrieving auth data:', error);
      return { token: null, user: null };
    }
  }
}