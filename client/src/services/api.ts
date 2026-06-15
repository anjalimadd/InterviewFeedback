import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_ENDPOINTS } from '../constants/api';
import type { AuthResponse, LoginCredentials, RegisterCredentials, User, ApiResponse } from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Base query for RTK Query
const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  credentials: 'include',
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

// Create base API
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Auth', 'User', 'Feedback'],
  endpoints: () => ({}),
});

// Inject auth endpoints
export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ApiResponse<AuthResponse>, LoginCredentials>({
      query: (credentials) => ({
        url: API_ENDPOINTS.AUTH_LOGIN,
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth', 'User'],
    }),

    register: builder.mutation<ApiResponse<AuthResponse>, RegisterCredentials>({
      query: (credentials) => ({
        url: API_ENDPOINTS.AUTH_REGISTER,
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth', 'User'],
    }),

    logout: builder.mutation<ApiResponse<{}>, void>({
      query: () => ({
        url: API_ENDPOINTS.AUTH_LOGOUT,
        method: 'POST',
      }),
      invalidatesTags: ['Auth', 'User'],
    }),

    getCurrentUser: builder.query<ApiResponse<User>, void>({
      query: () => API_ENDPOINTS.AUTH_ME,
      providesTags: ['Auth', 'User'],
    }),

    refreshToken: builder.mutation<ApiResponse<{ token: string }>, void>({
      query: () => ({
        url: API_ENDPOINTS.AUTH_REFRESH,
        method: 'POST',
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useRefreshTokenMutation,
} = authApi;
