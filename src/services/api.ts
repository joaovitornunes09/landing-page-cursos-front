import axios, { AxiosResponse } from 'axios';
import { Course } from '../types/course';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
console.log(API_BASE_URL, import.meta.env);
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const coursesService = {
  getAll: (): Promise<AxiosResponse<Course[]>> => api.get('/courses'),

  getFeatured: (): Promise<AxiosResponse<Course[]>> => api.get('/courses/featured'),

  getById: (id: string | number): Promise<AxiosResponse<Course>> => api.get(`/courses/${id}`),
};

export default api;
