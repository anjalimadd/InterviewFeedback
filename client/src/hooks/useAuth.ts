import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  registerStart,
  registerSuccess,
  registerFailure,
  logoutSuccess,
  clearError,
} from '../features/auth/authSlice';
import { useLoginMutation, useRegisterMutation, useLogoutMutation } from '../services/api';
import type { LoginCredentials, RegisterCredentials } from '../types/api';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isLoading, error, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );

  const [loginMutation] = useLoginMutation();
  const [registerMutation] = useRegisterMutation();
  const [logoutMutation] = useLogoutMutation();

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      dispatch(loginStart());
      try {
        const result = await loginMutation(credentials).unwrap();
        dispatch(loginSuccess(result.data));
        localStorage.setItem('accessToken', result.data.token);
      } catch (err: any) {
        const errorMessage = err?.data?.message || err?.message || 'Login failed';
        dispatch(loginFailure(errorMessage));
      }
    },
    [dispatch, loginMutation]
  );

  const register = useCallback(
    async (credentials: RegisterCredentials) => {
      dispatch(registerStart());
      try {
        const result = await registerMutation(credentials).unwrap();
        dispatch(registerSuccess(result.data));
        localStorage.setItem('accessToken', result.data.token);
      } catch (err: any) {
        const errorMessage = err?.data?.message || err?.message || 'Registration failed';
        dispatch(registerFailure(errorMessage));
      }
    },
    [dispatch, registerMutation]
  );

  const logout = useCallback(async () => {
    try {
      await logoutMutation().unwrap();
    } catch (_) {
      // Swallow logout errors - always clear local state
    } finally {
      dispatch(logoutSuccess());
      localStorage.removeItem('accessToken');
    }
  }, [dispatch, logoutMutation]);

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    clearError: () => dispatch(clearError()),
  };
};
