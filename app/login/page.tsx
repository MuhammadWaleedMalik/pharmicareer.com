'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PageLayout from '@/components/PageLayout';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';

function LoginContent() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get('type');
  const redirect = searchParams.get('redirect') || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const isEmployer = type === 'employer';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error('Please enter your email and password');
      return;
    }
    setLoading(true);
    const result = await login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      toast.success(`Welcome back! ${result.message} 🎉`);
      // Check role and redirect accordingly
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      const role = data.user?.role;
      if (role === 'Admin') router.push('/dashboard/admin');
      else if (role === 'Employer') router.push('/dashboard/employer');
      else router.push('/dashboard/jobseeker');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#5CAFC5]/10 via-white to-[#F8B22E]/10 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-4xl font-black tracking-tight">
              <span className="text-[#5CAFC5]">HEALTHE</span>
              <span className="text-gray-700">CAREER</span>
            </h1>
          </Link>
          <p className="text-gray-500 text-sm mt-2">Healthcare Job Portal</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Tabs */}
          <div className="flex">
            <Link
              href="/login"
              className={`flex-1 py-4 text-center text-sm font-bold transition-colors ${!isEmployer ? 'bg-[#5CAFC5] text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            >
              Job Seeker Login
            </Link>
            <Link
              href="/login?type=employer"
              className={`flex-1 py-4 text-center text-sm font-bold transition-colors ${isEmployer ? 'bg-[#F8B22E] text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            >
              Employer Login
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="Email address"
                  className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                  required
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2">
                  {showPass ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-all disabled:opacity-60 ${isEmployer ? 'bg-gradient-to-r from-[#F8B22E] to-[#e5a327]' : 'bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5]'}`}
            >
              <LogIn className="w-4 h-4" />
              {loading ? 'Signing in...' : isEmployer ? 'Employer Sign In' : 'Job Seeker Sign In'}
            </button>

            <div className="mt-6 text-center border-t pt-4">
              <p className="text-sm text-gray-600">
                Don&apos;t have an account?{' '}
                <Link href={`/signup${isEmployer ? '?role=Employer' : ''}`} className="text-[#5CAFC5] font-semibold hover:underline">
                  Sign up free
                </Link>
              </p>
            </div>

            {/* Admin hint */}
            <div className="mt-3 bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">
                <a href="/site-admin/" className="underline">Pharmicareer admin sign-in</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#5CAFC5]" /></div>}>
      <LoginContent />
    </Suspense>
  );
}
