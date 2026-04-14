'use client';

import Link from 'next/link';
import { Mail, Printer, Link as LinkIcon, User, LogOut, ChevronDown, Bell } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully. See you again!');
    router.push('/');
    setDropdownOpen(false);
  };

  const handlePostJob = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault();
      toast.error('Please log in as an Employer to post a job');
      router.push('/login?type=employer');
    } else if (user.role !== 'Employer') {
      e.preventDefault();
      toast.error('Only employers can post jobs');
    }
  };

  return (
    <header className="bg-gradient-to-r from-[#89898A] to-[#6b6b6c] text-white shadow-md">
      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center gap-2">
              <div className="bg-[#5CAFC5] text-white px-2.5 py-1 rounded text-center">
                <div className="text-xl font-bold leading-none">25</div>
                <div className="text-[10px] leading-none">Years</div>
              </div>
              <div className="bg-[#F8B22E] rounded-full w-10 h-10 flex items-center justify-center shadow-md">
                <span className="text-xl">💊</span>
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight leading-none">
                <span className="text-[#5CAFC5]">HEALTHE</span>
                <span className="text-gray-200">CAREER</span>
              </h1>
              <p className="text-xs text-gray-400 font-normal mt-0.5">Healthcare Jobs & Industry Resources</p>
            </div>
          </Link>

          {/* Right Nav */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm text-gray-300 hidden md:block">
                  Welcome, <strong className="text-[#5CAFC5]">{user.name}</strong>
                </span>

                <Link
                  href="/find-job"
                  className="text-sm text-white hover:text-[#5CAFC5] transition-colors hidden md:block"
                >
                  Find a Job
                </Link>

                {user.role === 'Employer' || user.role === 'Admin' ? (
                  <Link
                    href="/post-job"
                    className="bg-[#F8B22E] text-white px-4 py-1.5 rounded text-sm font-semibold hover:bg-[#e5a327] transition-colors shadow-sm"
                  >
                    Post a Job
                  </Link>
                ) : null}

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-full transition-colors text-sm"
                  >
                    <User className="w-4 h-4" />
                    <span className="hidden md:block">{user.name.split(' ')[0]}</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white text-gray-800 rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                      <div className="px-4 py-3 bg-gradient-to-r from-[#5CAFC5]/10 to-[#F8B22E]/10 border-b">
                        <p className="font-semibold text-sm">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.role}</p>
                      </div>
                      <Link
                        href={`/dashboard/${user.role.toLowerCase()}`}
                        className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 transition-colors text-sm"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <User className="w-4 h-4 text-[#5CAFC5]" />
                        My Dashboard
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 hover:bg-red-50 text-red-600 transition-colors text-sm border-t"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link href="/find-job" className="text-sm text-white hover:text-[#5CAFC5] transition-colors hidden md:block">
                  Find a Job
                </Link>
                <Link href="/login?type=employer" className="text-sm text-white hover:text-[#5CAFC5] transition-colors">
                  Employer Log In
                </Link>
                <Link
                  href="/post-job"
                  onClick={handlePostJob}
                  className="bg-[#F8B22E] text-white px-4 py-1.5 rounded text-sm font-semibold hover:bg-[#e5a327] transition-colors shadow-sm"
                >
                  Post a Job
                </Link>
                <Link href="/login" className="text-sm text-white hover:text-[#5CAFC5] transition-colors">
                  Job Seeker Log In
                </Link>
                <Link
                  href="/signup"
                  className="bg-[#5CAFC5] text-white px-4 py-1.5 rounded text-sm font-semibold hover:bg-[#4a9fb5] transition-colors shadow-sm"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Floating action buttons */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 bg-[#5CAFC5] p-1.5 rounded-l-lg z-50 shadow-lg">
        <button title="Email" className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded transition-colors">
          <Mail className="w-4 h-4" />
        </button>
        <button title="Print" className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded transition-colors">
          <Printer className="w-4 h-4" />
        </button>
        <button title="Share Link" className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded transition-colors">
          <LinkIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Click outside to close */}
      {dropdownOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
      )}
    </header>
  );
}
