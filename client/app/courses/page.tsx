'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { coursesActions } from '@/store/courses/coursesSlice';
import CourseCard from '@/components/courses/CourseCard';

export default function CoursesPage() {
  const dispatch = useAppDispatch();
  const { courses, loading, filter } = useAppSelector((state) => state.courses);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (filter === 'all') {
      dispatch(coursesActions.fetchCoursesRequest());
    } else {
      dispatch(coursesActions.fetchCoursesByLevelRequest(filter));
    }
  }, [filter]);

  const handleFilterChange = (newFilter: string) => {
    dispatch(coursesActions.setFilter(newFilter as 'all' | 'beginner' | 'intermediate' | 'advanced'));
  };

  const filteredCourses = Array.isArray(courses) 
    ? courses.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="bg-background-light">
        {/* Page Header */}
        <div className="bg-white border-b border-card-border py-12">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <h1 className="text-5xl font-extrabold mb-4">Explore Courses</h1>
            <p className="text-[#49699c] max-w-[600px]">
              Choose from a wide variety of topics and start your journey towards excellence today
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 py-12">
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#49699c]">
                search
              </span>
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Level Filter */}
          <div className="flex flex-wrap gap-3 mb-6">
            {['all', 'beginner', 'intermediate', 'advanced'].map((level) => (
              <button
                key={level}
                onClick={() => handleFilterChange(level)}
                className={`px-6 py-3 rounded-lg font-bold text-sm transition-all ${
                  filter === level
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white border border-card-border text-[#49699c] hover:border-primary hover:text-primary'
                }`}
              >
                {level === 'all' ? 'All Courses' : level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <p className="text-sm text-[#49699c] mb-6">
            Showing <span className="font-bold text-[#0d131c]">{filteredCourses.length}</span> courses
          </p>

          {/* Courses Grid */}
          {loading ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-video bg-gray-200 rounded-[16px] mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCourses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-[#49699c] mb-4">sentiment_dissatisfied</span>
              <p className="text-[#49699c]">No courses found matching your criteria</p>
            </div>
          )}
        </div>
    </div>
  );
}
