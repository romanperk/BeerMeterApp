import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IUser } from '../types';

interface AuthState {
  user: IUser | null;
  userId: string | null;
  isLoggedIn: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  userId: null,
  isLoggedIn: false,
  loading: true,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ userId: string; email: string }>) => {
      state.userId = action.payload.userId;
      state.user = {
        userId: action.payload.userId,
        email: action.payload.email,
      };
      state.isLoggedIn = true;
      state.loading = false;
    },
    loginSuccess: (state, action: PayloadAction<IUser>) => {
      state.user = action.payload;
      state.userId = action.payload.userId;
      state.isLoggedIn = true;
      state.loading = false;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.userId = null;
      state.isLoggedIn = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { login, loginSuccess, loginFailure, logout, setLoading } = authSlice.actions;
export default authSlice.reducer;
