'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { authActions } from '@/store/auth/authSlice';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/courses');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(authActions.loginRequest({ email, password }));
  };

  return (
    <div className="flex items-center bg-background-light py-12">
        <div className="mx-auto w-full max-w-md px-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold mb-2">Welcome Back</h1>
            <p className="text-[#49699c]">Sign in to your account</p>
          </div>

          <div className="bg-white p-8 rounded-[16px] border border-card-border shadow-lg">
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                  {error}
                </div>
              )}

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-card-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-card-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center justify-between mb-6">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm">Remember me</span>
                </label>
                <Link href="#" className="text-sm text-primary font-bold hover:underline">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-[56px] bg-primary text-white font-extrabold rounded-xl shadow-hero-btn hover:translate-y-[-2px] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>

              <p className="text-center text-sm text-[#49699c] mt-6">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="text-primary font-bold hover:underline">
                  Register here
                </Link>
              </p>

              <div className="mt-6 pt-6 border-t border-card-border">
                <p className="text-center text-xs text-[#49699c]">
                  Test accounts: alice@lms.com / student123 | john@lms.com / instructor123
                </p>
              </div>
            </form>
          </div>
        </div>
    </div>
  );
}
