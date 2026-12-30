import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Courses } from '../type/courses';
import type { CourseSortOption } from '../type/filter';

interface SearchParams {
  search?: string;
  limit?: number;
  sort?: CourseSortOption;
}
export const courses = createApi({
  reducerPath: 'courses',
  baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_API_BASE_URL}/` }),
  endpoints: (builder) => ({
    getCourses: builder.query<Courses[], SearchParams>({
      query: ({ search, limit = 10, sort }) => ({
        url: 'courses',
        params: { search, limit, sort },
      }),
    }),
  }),
});

export const { useGetCoursesQuery } = courses;
