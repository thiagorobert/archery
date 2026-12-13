/**
 * Shared constants used across frontend and backend
 */

/**
 * Session expiry duration in days
 * Sessions inactive for this duration will be considered expired
 */
export const SESSION_EXPIRY_DAYS = 90;

/**
 * Ghost user deduplication window in minutes
 * If a new request comes from the same IP within this window,
 * reuse the existing user instead of creating a new one
 */
export const DEDUP_WINDOW_MINUTES = 5;
