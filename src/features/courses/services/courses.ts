import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Courses } from '../type/courses';

interface SearchParams {
  search?: string;
  limit?: number;
}
export const courses = createApi({
  reducerPath: 'courses',
  baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_API_BASE_URL}/` }),
  endpoints: (builder) => ({
    getCourses: builder.query<Courses[], SearchParams>({
      query: ({ search, limit = 10 }) => ({
        url: 'courses',
        params: { search, limit }
      }),
    }),
  }),
});

export const { useGetCoursesQuery } = courses;