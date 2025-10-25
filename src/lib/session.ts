"use client";

/**
 * Utility functions for managing session and userId in localStorage.
 * Works only on the client side in Next.js (App Router compatible).
 */

const SESSION_KEY = "session";
const USER_ID_KEY = "userId";

/**
 * Save the session token and user ID to localStorage.
 * @param session - The session token (e.g., JWT or session string)
 * @param userId - The unique user identifier
 */
export const saveSession = (session: string, userId: string): void => {
  if (typeof window === "undefined") return; // Ensure client-side
  localStorage.setItem(SESSION_KEY, session);
  localStorage.setItem(USER_ID_KEY, userId);
};

/**
 * Retrieve the stored session token.
 * @returns The session string or null if not found
 */
export const getSession = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(SESSION_KEY);
};

/**
 * Retrieve the stored user ID.
 * @returns The user ID string or null if not found
 */
export const getUserId = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(USER_ID_KEY);
};

/**
 * Remove the session and user ID from localStorage (logout).
 */
export const clearSession = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(USER_ID_KEY);
};

/**
 * Check if a valid session exists.
 * @returns true if session exists, false otherwise
 */
export const hasActiveSession = (): boolean => {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem(SESSION_KEY);
};
