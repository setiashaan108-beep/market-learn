import { lazy } from 'react';
import PublicLayout from '../../layouts/PublicLayout';
const HomePage = lazy(() => import('../../pages/HomePage'));
const LoginPage = lazy(() => import('../../pages/LoginPage'));
// const CoursePage = lazy(() => import('../../pages/CoursePage'));
import CoursePage from '../../pages/CoursePage';
const UnauthorizedPage = lazy(() => import('../../pages/UnauthorizedPage'));

const AdminLayout = lazy(() => import('../../layouts/AdminLayout'));
const InstructorLayout = lazy(() => import('../../layouts/InstructorLayout'));
const LearnerLayout = lazy(() => import('../../layouts/LearnerLayout'));
import ProtectedRoute from '../router/ProtectedRoute';

export const routes = [
  {
    element: <PublicLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/courses',
        element: <CoursePage />,
      },
      {
        path: '/courses/:courseId',
        element: <h1>Course Details Page</h1>,
      },
      {
        path: '/instructors',
        element: <h1>Instructors Page</h1>,
      },
      {
        path: '/instructors/:instructorId',
        element: <h1>Instructor Details Page</h1>,
      },
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/register',
        element: <h1>Register Page</h1>,
      },
      {
        path: '/forgot-password',
        element: <h1>Forgot Password Page</h1>,
      },
      {
        path: '/unauthorized',
        element: <UnauthorizedPage />,
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={['learner']} />, // This will protect the routes below
    children: [
      {
        path: '/app',
        element: <LearnerLayout />,
        children: [
          {
            index: true,
            element: <p>Learner Dashboard</p>,
          },
          {
            path: 'profile',
            element: <p>Learner Profile Page</p>,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={['admin']} />, // This will protect the routes below
    children: [
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <p>Admin Dashboard</p>,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={['instructor']} />, // This will protect the routes below
    children: [
      {
        path: '/instructor',
        element: <InstructorLayout />,
        children: [
          {
            index: true,
            element: <p>Instructor Dashboard</p>,
          },
        ],
      },
    ],
  },
];
