import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { IItem } from '../../types';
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
    baseUrl: `${BASE_URL}/api/items/`,
    prepareHeaders: (headers) => {
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  });

  return baseQuery(args, api, extraOptions);
};

export const itemsApi = createApi({
  reducerPath: 'itemsApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Item'],
  endpoints: (builder) => ({
    getItem: builder.query<IItem, string>({
      query: (itemId) => `getItem/${itemId}`,
      providesTags: (_result, _error, itemId) => [{ type: 'Item', id: itemId }],
    }),
    getItems: builder.query<IItem[], string>({
      query: (listId) => `getItems/${listId}`,
      providesTags: (result) =>
        result
          ? [...result.map(({ itemId }) => ({ type: 'Item' as const, id: itemId })), 'Item']
          : ['Item'],
    }),
    createItem: builder.mutation<
      IItem,
      {
        listId: string;
        name: string;
        type: string;
        size?: number;
        amount: number;
        price: number;
      }
    >({
      query: (newItem) => ({
        url: 'createItem',
        method: 'POST',
        body: newItem,
      }),
      invalidatesTags: ['Item'],
    }),
    increaseItemAmount: builder.mutation<void, string>({
      query: (itemId) => ({
        url: `increase/${itemId}`,
        method: 'PUT',
      }),
      invalidatesTags: (_result, _error, itemId) => [{ type: 'Item', id: itemId }, 'Item'],
    }),
    decreaseItemAmount: builder.mutation<void, string>({
      query: (itemId) => ({
        url: `decrease/${itemId}`,
        method: 'PUT',
      }),
      invalidatesTags: (_result, _error, itemId) => [{ type: 'Item', id: itemId }, 'Item'],
    }),
    updateItem: builder.mutation<
      IItem,
      { amount?: number; name?: string; itemId: string; size?: string; type?: string; price?: string }
    >({
      query: (updatedItem) => ({
        url: `updateItem/${updatedItem.itemId}`,
        method: 'PUT',
        body: {
          name: updatedItem.name,
          size: updatedItem.size,
          type: updatedItem.type,
          amount: updatedItem.amount,
          price: updatedItem.price,
        },
      }),
      invalidatesTags: (_result, _error, { itemId }) => [{ type: 'Item', id: itemId }],
    }),
    deleteItem: builder.mutation<void, string>({
      query: (itemId) => ({
        url: `deleteItem/${itemId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Item'],
    }),
  }),
});

export const {
  useGetItemsQuery,
  useGetItemQuery,
  useIncreaseItemAmountMutation,
  useDecreaseItemAmountMutation,
  useCreateItemMutation,
  useUpdateItemMutation,
  useDeleteItemMutation,
} = itemsApi;
