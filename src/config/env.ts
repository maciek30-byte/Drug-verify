/**
 * Environment configuration wrapper
 * Provides type-safe access to environment variables
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
