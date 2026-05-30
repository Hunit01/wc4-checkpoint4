/**
 * authService.ts
 * Service: Authentication API Service
 * Description: Contains all HTTP API calls related to authentication.
 *              Uses Axios to communicate with the Express backend server.
 * Base URL: http://localhost:5000/api/auth
 * Author: [Your Name] | Student ID: [Your ID]
 */

import axios from 'axios';

// Base URL for all authentication API endpoints
const API_BASE_URL = 'http://localhost:5000/api/auth';

// ── Interfaces ────────────────────────────────────────────────────────────────

/**
 * Interface: RegisterData
 * Shape of data sent to POST /api/auth/register
 */
export interface RegisterData {
  name: string;
  email: string;
  contactNumber: string;
  gender: string;
  password: string;
  confirmPassword: string;
}

/**
 * Interface: LoginData
 * Shape of data sent to POST /api/auth/login
 */
export interface LoginData {
  email: string;
  password: string;
}

/**
 * Interface: AuthResponse
 * Shape of response received from the backend auth endpoints
 */
export interface AuthResponse {
  message: string;       // Human-readable status message
  token?: string;        // JWT token (only on successful login)
  userId?: string;       // New student's ID (only on successful register)
  user?: {               // User info (only on successful login)
    id: string;
    name: string;
    email: string;
    gender: string;
    contactNumber: string;
  };
}

// ── API Functions ─────────────────────────────────────────────────────────────

/**
 * registerStudent
 * Sends student registration data to the backend
 * Endpoint: POST /api/auth/register
 * @param data - RegisterData object with all form fields
 * @returns AuthResponse with success message and userId
 */
export const registerStudent = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await axios.post<AuthResponse>(API_BASE_URL + '/register', data);
  return response.data;
};

/**
 * loginStudent
 * Sends login credentials to the backend and receives a JWT token
 * Endpoint: POST /api/auth/login
 * @param data - LoginData object with email and password
 * @returns AuthResponse with JWT token and user info
 */
export const loginStudent = async (data: LoginData): Promise<AuthResponse> => {
  const response = await axios.post<AuthResponse>(API_BASE_URL + '/login', data);
  return response.data;
};

/**
 * getProfile
 * Fetches the logged-in user's profile from a protected route
 * Endpoint: GET /api/auth/profile
 * Requires a valid JWT token in the Authorization header
 * @param token - JWT token from localStorage
 * @returns AuthResponse with decoded user info
 */
export const getProfile = async (token: string): Promise<AuthResponse> => {
  const response = await axios.get<AuthResponse>(API_BASE_URL + '/profile', {
    headers: { Authorization: 'Bearer ' + token }, // Attach JWT as Bearer token
  });
  return response.data;
};