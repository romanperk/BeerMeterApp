import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { IList } from '../../types';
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

  if (!token) {
    console.error('No auth token available');
  }

  const baseQuery = fetchBaseQuery({
    baseUrl: `${BASE_URL}/api/lists/`,
    prepareHeaders: (headers) => {
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  });

  return baseQuery(args, api, extraOptions);
};

export const listsApi = createApi({
  reducerPath: 'listsApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['List'],
  endpoints: (builder) => ({
    getLists: builder.query<IList[], string>({
      query: (userId) => userId,
      providesTags: (result) =>
        result
          ? [
              ...result
                .filter((list) => list.listId)
                .map(({ listId }) => ({ type: 'List' as const, id: listId! })),
              'List',
            ]
          : ['List'],
    }),
    getList: builder.query<IList, { listId: string; userId: string }>({
      query: ({ listId, userId }) => `getList/${listId}?userId=${userId}`,
      providesTags: (_result, _error, { listId }) => [{ type: 'List', id: listId }],
    }),
    createList: builder.mutation<IList, { place: string; type: string; userId: string }>({
      query: (newList) => ({
        url: '/createList',
        method: 'POST',
        body: newList,
      }),
      invalidatesTags: ['List'],
    }),
    updateList: builder.mutation<IList, { listId: string; place: string; type: string }>({
      query: (updatedList) => ({
        url: `/updateList/${updatedList.listId}`,
        method: 'PUT',
        body: {
          place: updatedList.place,
          type: updatedList.type,
        },
      }),
      invalidatesTags: (_result, _error, { listId }) => [{ type: 'List', id: listId }],
    }),
    deleteList: builder.mutation<void, string>({
      query: (listId) => ({
        url: `/deleteList/${listId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['List'],
    }),
  }),
});

export const {
  useGetListsQuery,
  useGetListQuery,
  useCreateListMutation,
  useUpdateListMutation,
  useDeleteListMutation,
} = listsApi;
