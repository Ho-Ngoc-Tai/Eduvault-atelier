import Link from 'next/link';
import { Course } from '@/types/course';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-[16px] border border-card-border bg-white transition-all duration-300 hover:shadow-card-hover hover:translate-y-[-4px]">
      {/* Course Image */}
      <div className="relative aspect-video overflow-hidden">
        <div className="h-full w-full bg-gradient-to-br from-primary/10 to-purple-500/10 flex items-center justify-center">
          <span className="material-symbols-outlined text-6xl text-primary opacity-50">school</span>
        </div>
        
        {/* Level Badge */}
        <div className={`absolute left-3 top-3 rounded-md px-2 py-1 text-[10px] font-black uppercase ${getLevelColor(course.level)}`}>
          {course.level}
        </div>
      </div>

      {/* Course Info */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">
            {course.level}
          </span>
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-yellow-500">star</span>
            <span className="text-sm font-bold">4.8</span>
          </div>
        </div>

        <Link href={`/courses/${course._id}`}>
          <h3 className="mb-2 text-lg font-extrabold leading-tight group-hover:text-primary transition-colors cursor-pointer">
            {course.title}
          </h3>
        </Link>

        <p className="mb-4 text-sm text-[#49699c]">
          {course.instructor}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-card-border pt-4">
          <p className="text-xl font-black text-primary">${course.price}</p>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">
            <span className="material-symbols-outlined">shopping_cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
