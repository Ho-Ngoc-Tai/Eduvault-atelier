import api from './api';
import { Course, CourseFormData } from '@/types/course';

const COURSE_SERVICE_URL = 'http://localhost:3002/courses';

export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    const response = await api.get(COURSE_SERVICE_URL);
    // API returns { message, count, courses: [...] }
    return response.data.courses || [];
  },

  async getCourseById(id: string): Promise<Course> {
    const response = await api.get(`${COURSE_SERVICE_URL}/${id}`);
    return response.data;
  },

  async getCoursesByLevel(level: string): Promise<Course[]> {
    const response = await api.get(`${COURSE_SERVICE_URL}/level/${level}`);
    // API returns { message, count, courses: [...] }
    return response.data.courses || [];
  },

  async createCourse(data: CourseFormData): Promise<Course> {
    const response = await api.post(COURSE_SERVICE_URL, data);
    return response.data;
  },

  async updateCourse(id: string, data: Partial<CourseFormData>): Promise<Course> {
    const response = await api.put(`${COURSE_SERVICE_URL}/${id}`, data);
    return response.data;
  },

  async deleteCourse(id: string): Promise<void> {
    await api.delete(`${COURSE_SERVICE_URL}/${id}`);
  },
};
