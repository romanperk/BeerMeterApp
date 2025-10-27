import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { IUser } from '../../types';
import supabase from '../../services/supabase';
import { BASE_URL } from '@env';

const baseQueryWithAuth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args: string | FetchArgs,
  api,
  extraOptions
) => {
  // First try to get the current session
  let session = (await supabase.auth.getSession()).data.session;
  
  // If no session, try to refresh it
  if (!session) {
    const { data } = await supabase.auth.refreshSession();
    session = data.session;
  }

  const token = session?.access_token || null;

  const baseQuery = fetchBaseQuery({
    baseUrl: `${BASE_URL}/api/users/`,
    prepareHeaders: (headers) => {
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  });

  return baseQuery(args, api, extraOptions);
};

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['User'],
  endpoints: (builder) => ({
    getAllUsers: builder.query<IUser[], void>({
      query: () => '',
      providesTags: ['User'],
    }),
    getUser: builder.query<IUser, string>({
      query: (userId) => `getUser/${userId}`,
      providesTags: (_result, _error, userId) => [{ type: 'User', id: userId }],
    }),
    createUser: builder.mutation<IUser, { email: string; userId: string }>({
      query: (newUser) => ({
        url: 'createUser',
        method: 'POST',
        body: newUser,
      }),
      invalidatesTags: ['User'],
    }),
    updateUser: builder.mutation<
      IUser,
      { userId: string; firstName: string; lastName: string; favDrink: string }
    >({
      query: (updatedUser) => ({
        url: `updateUserInfo/${updatedUser.userId}`,
        method: 'PUT',
        body: {
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          favDrink: updatedUser.favDrink,
        },
      }),
      invalidatesTags: (_result, _error, { userId }) => [{ type: 'User', id: userId }],
    }),
  }),
});

export const { useGetAllUsersQuery, useGetUserQuery, useCreateUserMutation, useUpdateUserMutation } = userApi;
