'use client';

import { Search, ChevronRight, Home, Users, Briefcase, BookOpen, Calendar, HelpCircle, FileText, Scale, Phone, Star, Newspaper, Building2 } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';
import { useState } from 'react';

const menuItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Partners', href: '/partners', icon: Star },
  { label: 'Today Stories', href: '/stories', icon: Newspaper },
  { label: 'Press Releases', href: '/press-releases', icon: FileText },
  { label: 'Company Directory', href: '/directory', icon: Building2 },
  { label: 'Articles', href: '/articles', icon: BookOpen },
  { label: 'Events', href: '/events', icon: Calendar, hasSubmenu: true },
  { label: 'Find a Job', href: '/find-job', icon: Briefcase },
  { label: 'Post a Job', href: '/post-job', icon: Briefcase },
  { label: 'Professionals', href: '/professionals', icon: Users },
  { label: 'Employers', href: '/employers', icon: Building2 },
  { label: 'About Us', href: '/about', icon: Users },
  { label: 'FAQs', href: '/faqs', icon: HelpCircle },
  { label: 'Contribute', href: '/contribute', icon: FileText },
  { label: 'Editorial Guidelines', href: '/guidelines', icon: FileText },
  { label: 'Legal', href: '/legal', icon: Scale, hasSubmenu: true },
  { label: 'Contact Us', href: '/contact', icon: Phone },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [search, setSearch] = useState('');

  const filtered = menuItems.filter(item =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="fixed left-0 top-0 h-full w-[180px] bg-gradient-to-b from-[#5CAFC5] to-[#3d8fa6] text-white overflow-y-auto z-40 shadow-lg">
      <div className="p-3">
        <h2 className="text-base font-bold mb-3 text-white uppercase tracking-wider text-center border-b border-white/20 pb-2">
          Main Menu
        </h2>

        <div className="mb-3 relative">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full px-2 py-1.5 pr-7 rounded text-gray-800 text-xs focus:outline-none focus:ring-2 focus:ring-white"
          />
          <Search className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
        </div>

        <nav>
          <ul className="space-y-0.5">
            {filtered.map((item, index) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <li key={index}>
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between px-2 py-1.5 rounded transition-all text-xs group ${
                      isActive
                        ? 'bg-white text-[#5CAFC5] font-semibold shadow-sm'
                        : 'hover:bg-white/20 text-white'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Icon className="w-3 h-3 flex-shrink-0" />
                      {item.label}
                    </span>
                    {item.hasSubmenu && <ChevronRight className="w-3 h-3" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Auth quick links */}
        <div className="mt-3 border-t border-white/20 pt-3 space-y-1.5">
          {user ? (
            <Link
              href={`/dashboard/${user.role.toLowerCase()}`}
              className="block text-center bg-white text-[#5CAFC5] px-2 py-1.5 rounded text-xs font-semibold hover:bg-gray-100 transition-colors shadow-sm"
            >
              My Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="block text-center bg-white text-[#5CAFC5] px-2 py-1.5 rounded text-xs font-semibold hover:bg-gray-100 transition-colors">
                Job Seeker Login
              </Link>
              <Link href="/login?type=employer" className="block text-center bg-[#F8B22E] text-white px-2 py-1.5 rounded text-xs font-semibold hover:bg-[#e5a327] transition-colors">
                Employer Login
              </Link>
              <Link href="/signup" className="block text-center border border-white text-white px-2 py-1.5 rounded text-xs font-semibold hover:bg-white/10 transition-colors">
                Sign Up Free
              </Link>
            </>
          )}
        </div>

        <div className="mt-3 bg-white/10 backdrop-blur-sm text-white p-2 rounded text-center text-xs font-medium border border-white/20">
          🏥 Healthcare Careers
          <br />
          <span className="text-white/80 text-[10px]">25+ Years of Excellence</span>
        </div>
      </div>
    </aside>
  );
}
