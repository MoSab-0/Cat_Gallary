import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Breed {
  id: string;
  name: string;
  temperament: string;
  origin: string;
  description: string;
  life_span: string;
}

export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
  breeds?: Breed[];
}

export const catApi = createApi({
  reducerPath: 'catApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.thecatapi.com/v1/' }),
  endpoints: (builder) => ({
    getRandomCat: builder.query<CatImage[], void>({
      query: () => 'images/search?has_breeds=1',
      keepUnusedDataFor: 0,
    }),
    getGalleryCats: builder.query<CatImage[], { limit: number; page: number }>({
      query: ({ limit = 10, page = 0 }) => `images/search?limit=${limit}&page=${page}&has_breeds=1`,
    }),
    getCatDetails: builder.query<CatImage, string>({
      query: (id) => `images/${id}`,
    }),
  }),
});

export const {
  useGetRandomCatQuery,
  useLazyGetRandomCatQuery,
  useGetGalleryCatsQuery,
  useGetCatDetailsQuery,
} = catApi;
