'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { authActions } from '@/store/auth/authSlice';

export default function Header() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(authActions.logout());
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-card-border glass-nav">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
            <span className="material-symbols-outlined">school</span>
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">EduMaster</h2>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex flex-1 justify-center gap-10">
          <Link href="/courses" className="text-sm font-bold hover:text-primary transition-colors">
            Courses
          </Link>
          <Link href="#" className="text-sm font-bold hover:text-primary transition-colors">
            Mentors
          </Link>
          <Link href="#" className="text-sm font-bold hover:text-primary transition-colors">
            Pricing
          </Link>
          <Link href="#" className="text-sm font-bold hover:text-primary transition-colors">
            Enterprise
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden sm:block text-sm font-medium">
                Welcome, {user?.username}
              </span>
              <button
                onClick={handleLogout}
                className="hidden sm:flex h-10 items-center justify-center rounded-lg px-4 text-sm font-bold hover:bg-gray-200 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">
                <button className="hidden sm:flex h-10 items-center justify-center rounded-lg px-4 text-sm font-bold hover:bg-gray-200 transition-colors">
                  Login
                </button>
              </Link>
              <Link href="/register">
                <button className="flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                  Join for Free
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
