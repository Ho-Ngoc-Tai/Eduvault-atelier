import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Course } from '@/types/course';

interface CoursesState {
  courses: Course[];
  selectedCourse: Course | null;
  loading: boolean;
  error: string | null;
  filter: 'all' | 'beginner' | 'intermediate' | 'advanced';
}

const initialState: CoursesState = {
  courses: [],
  selectedCourse: null,
  loading: false,
  error: null,
  filter: 'all',
};

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    fetchCoursesRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCoursesSuccess: (state, action: PayloadAction<Course[]>) => {
      state.loading = false;
      state.courses = action.payload;
      state.error = null;
    },
    fetchCoursesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchCoursesByLevelRequest: (state, action: PayloadAction<string>) => {
      state.loading = true;
      state.error = null;
    },
    fetchCourseByIdRequest: (state, action: PayloadAction<string>) => {
      state.loading = true;
      state.error = null;
    },
    fetchCourseByIdSuccess: (state, action: PayloadAction<Course>) => {
      state.loading = false;
      state.selectedCourse = action.payload;
      state.error = null;
    },
    fetchCourseByIdFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    setFilter: (state, action: PayloadAction<'all' | 'beginner' | 'intermediate' | 'advanced'>) => {
      state.filter = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const coursesActions = coursesSlice.actions;
export default coursesSlice.reducer;
