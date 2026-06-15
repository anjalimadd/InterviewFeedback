import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice'; // function that updates Redux state based on actions
import { apiSlice } from '../services/api'; // API cache

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
