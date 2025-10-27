import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import { userApi } from './api/userApi';
import { listsApi } from './api/listsApi';
import { itemsApi } from './api/itemsApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [userApi.reducerPath]: userApi.reducer,
    [listsApi.reducerPath]: listsApi.reducer,
    [itemsApi.reducerPath]: itemsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware, listsApi.middleware, itemsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
