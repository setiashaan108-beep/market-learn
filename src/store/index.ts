import { configureStore } from '@reduxjs/toolkit';
import { coursesAPI } from '../features/home/services/courseAPI';
import { courses } from '../features/courses/services/courses';
import { instructorsApi } from '../features/home/services/instructorsAPI';

export const store = configureStore({
  reducer: {
    [coursesAPI.reducerPath]: coursesAPI.reducer,
    [instructorsApi.reducerPath]: instructorsApi.reducer,
    [courses.reducerPath]: courses.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      coursesAPI.middleware,
      instructorsApi.middleware,
      courses.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
