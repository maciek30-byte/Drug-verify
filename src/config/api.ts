/**
 * API Configuration
 * Central place for all API endpoints
 */

import { API_BASE_URL } from "./env";

export const API_ENDPOINTS = {
  DRUGS: `${API_BASE_URL}/api/leki`,
  INTERACTIONS: `${API_BASE_URL}/interakcje`,
} as const;
