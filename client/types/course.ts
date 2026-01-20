export interface Course {
  _id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  category?: string;
  duration?: number;
  rating?: number;
  enrolledStudents?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CourseFormData {
  title: string;
  description: string;
  instructor: string;
  price: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  category?: string;
  duration?: number;
}
