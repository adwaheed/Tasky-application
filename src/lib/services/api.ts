import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../store';

export interface User {
  _id: string;
  name: string;
  email: string;
  image: string;
  role: 'USER' | 'ADMIN';
}

export interface Notification {
  _id: string;
  message: string;
  type: 'TASK_ASSIGNED' | 'TASK_STATUS_CHANGED' | 'TASK_UPDATED' | 'TASK_COMPLETED';
  isRead: boolean;
  createdAt: string;
  user: User;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  assignedTo: User;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

interface SignupResponse {
  message: string;
}

interface OtpVerifyResponse {
  token: string;
  user: User;
}

interface TaskResponse {
  success: boolean;
  data: Task;
}

interface TasksResponse {
  success: boolean;
  data: Task[];
}

const baseUrl = typeof window !== 'undefined' 
  ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api')
  : 'http://localhost:5000/api';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Profile', 'Tasks', 'Notifications'],
  endpoints: (builder) => ({
    // Auth endpoints
    login: builder.mutation<LoginResponse, { email: string; password: string }>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    signup: builder.mutation<SignupResponse, { name: string; email: string; password: string }>({
      query: (data) => ({
        url: '/auth/signup',
        method: 'POST',
        body: data,
      }),
    }),
    verifyOtp: builder.mutation<OtpVerifyResponse, { email: string; otp: string }>({
      query: (data) => ({
        url: '/otp/verify',
        method: 'POST',
        body: data,
      }),
    }),
    resendOtp: builder.mutation<{ message: string }, { email: string }>({
      query: (data) => ({
        url: '/otp/resend',
        method: 'POST',
        body: data,
      }),
    }),

    // Profile endpoints
    updateProfile: builder.mutation<{ data: User }, FormData>({
      query: (data) => ({
        url: '/users/profile',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Profile'],
    }),
    getProfile: builder.query<{ data: User }, void>({
      query: () => '/users/profile',
      providesTags: ['Profile'],
    }),

    // Task endpoints
    getTasks: builder.query<TasksResponse, void>({
      query: () => '/tasks',
      providesTags: ['Tasks'],
    }),
    getTask: builder.query<TaskResponse, string>({
      query: (id) => `/tasks/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Tasks', id }],
    }),
    createTask: builder.mutation<TaskResponse, { title: string; assignedTo: string }>({
      query: (data) => ({
        url: '/tasks',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Tasks'],
    }),
    updateTask: builder.mutation<TaskResponse, { id: string; status: Task['status'] }>({
      query: ({ id, status }) => ({
        url: `/tasks/${id}`,
        method: 'PUT',
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Tasks', id }, 'Tasks'],
    }),
    deleteTask: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Tasks'],
    }),

    // User endpoints for task assignment
    getAllUsers: builder.query<{ data: User[] }, void>({
      query: () => '/users/all',
    }),

    // Notification endpoints
    getNotifications: builder.query<{ data: Notification[] }, void>({
      query: () => '/notifications',
      providesTags: ['Notifications'],
    }),
    markNotificationAsRead: builder.mutation<{ data: Notification }, string>({
      query: (id) => ({
        url: `/notifications/${id}`,
        method: 'PUT',
      }),
      invalidatesTags: ['Notifications'],
    }),
    markAllNotificationsAsRead: builder.mutation<{ success: boolean }, void>({
      query: () => ({
        url: '/notifications/mark-all-read',
        method: 'PUT',
      }),
      invalidatesTags: ['Notifications'],
    }),
  }),
});

export const {
  // Auth hooks
  useLoginMutation,
  useSignupMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  
  // Profile hooks
  useUpdateProfileMutation,
  useGetProfileQuery,
  
  // Task hooks
  useGetTasksQuery,
  useGetTaskQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  
  // User hooks
  useGetAllUsersQuery,

  // Notification hooks
  useGetNotificationsQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
} = api;