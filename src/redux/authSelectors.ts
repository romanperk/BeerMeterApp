import { RootState } from './store';

export const getUser = (state: RootState) => state.auth.user;
export const getUserId = (state: RootState) => state.auth.userId;
export const getIsLoggedIn = (state: RootState) => state.auth.isLoggedIn;
export const getAuthLoading = (state: RootState) => state.auth.loading;
