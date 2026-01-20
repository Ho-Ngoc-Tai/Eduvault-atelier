'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { coursesActions } from '@/store/courses/coursesSlice';
import CourseCard from '../courses/CourseCard';

export default function FeaturedCourses() {
  const dispatch = useAppDispatch();
  const { courses, loading } = useAppSelector((state) => state.courses);

  useEffect(() => {
    dispatch(coursesActions.fetchCoursesRequest());
  }, []);

  // Ensure courses is an array before slicing
  const featuredCourses = Array.isArray(courses) ? courses.slice(0, 4) : [];

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight">Featured Courses</h2>
          <p className="mt-2 text-[#49699c]">Hand-picked top-rated courses for this month</p>
        </div>
        <Link href="/courses" className="text-base font-extrabold text-primary hover:underline flex items-center gap-1 group">
          View all courses
          <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-video bg-gray-200 rounded-[16px] mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}
