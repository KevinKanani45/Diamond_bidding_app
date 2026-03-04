import { decode } from 'base-64';
import { JWTPayload, User } from '../types';

/**
 * Decode JWT token payload without verification
 * Note: This is for client-side role extraction only
 * Server-side verification is still required for security
 */
export function decodeJWTPayload(token: string): JWTPayload | null {
  try {
    // JWT tokens have 3 parts separated by dots
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }

    // Decode the payload (second part)
    const payload = parts[1];

    // Add padding if needed for base64 decoding
    const paddedPayload = payload + '='.repeat((4 - payload.length % 4) % 4);

    // Decode base64
    const decodedPayload = decode(paddedPayload);

    // Parse JSON
    const parsedPayload = JSON.parse(decodedPayload);

    return parsedPayload as JWTPayload;
  } catch (error) {
    console.error('Error decoding JWT payload:', error);
    return null;
  }
}

/**
 * Check if JWT token is expired
 */
export function isTokenExpired(token: string): boolean {
  const payload = decodeJWTPayload(token);
  if (!payload || !payload.exp) {
    return true;
  }

  // Convert exp from seconds to milliseconds and compare with current time
  const expirationTime = payload.exp * 1000;
  const currentTime = Date.now();

  return currentTime >= expirationTime;
}

/**
 * Extract user information from JWT token
 */
export function extractUserFromToken(token: string): User | null {
  const payload = decodeJWTPayload(token);
  if (!payload) {
    return null;
  }

  return {
    id: payload.id,
    username: payload.username,
    email: payload.email,
    role: payload.role,
    createdAt: '', // These will be filled from API response if needed
    updatedAt: '',
  };
}

/**
 * Get user role from JWT token
 */
export function getUserRoleFromToken(token: string): 'admin' | 'user' | null {
  const payload = decodeJWTPayload(token);
  return payload?.role || null;
}