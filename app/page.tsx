'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import FeaturedStory from '@/components/FeaturedStory';
import ArticlesSection from '@/components/ArticlesSection';
import EventsNewsSection from '@/components/EventsNewsSection';
import JobsSection from '@/components/JobsSection';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/find-job?search=${encodeURIComponent(searchTerm)}`);
    } else {
      router.push('/find-job');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />

      <div className="ml-[180px]">
        <Header />

        {/* Hero Banner */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src="/hero-banner.png"
            alt="Healthecareer - Healthcare Job Portal"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#5CAFC5]/80 via-[#5CAFC5]/50 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8">
            <div>
              <h2 className="text-white text-3xl font-black mb-1 drop-shadow-lg">
                Healthcare Careers Start Here
              </h2>
              <p className="text-white/90 text-sm drop-shadow">
                Connecting 25,000+ healthcare professionals with top employers worldwide
              </p>
            </div>
          </div>
        </div>

        <main className="max-w-[1400px] mx-auto px-6 py-8">
          {/* Search Bar */}
          <section className="bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] p-6 rounded-xl mb-8 shadow-lg">
            <h3 className="text-white font-semibold text-lg mb-3">Search Healthcare Jobs</h3>
            <form onSubmit={handleSearch} className="flex gap-3">
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Job title, company, or keyword..."
                className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white shadow-inner text-sm"
              />
              <button
                type="submit"
                className="bg-[#F8B22E] text-white px-8 py-3 rounded-lg hover:bg-[#e5a327] transition-all font-bold flex items-center gap-2 shadow-md hover:shadow-lg"
              >
                <Search className="w-4 h-4" />
                SEARCH JOBS
              </button>
            </form>
            <div className="flex flex-wrap gap-2 mt-3">
              {['CRA Jobs', 'Medical Writer', 'Regulatory Affairs', 'Pharmacovigilance', 'Clinical Manager'].map(tag => (
                <button
                  key={tag}
                  onClick={() => { setSearchTerm(tag); router.push(`/find-job?search=${encodeURIComponent(tag)}`); }}
                  className="bg-white/20 text-white text-xs px-3 py-1 rounded-full hover:bg-white/30 transition-colors border border-white/30"
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          {/* Stats Strip */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {[
              { num: '12,500+', label: 'Active Jobs', icon: '💼' },
              { num: '3,200+', label: 'Companies', icon: '🏢' },
              { num: '48,000+', label: 'Professionals', icon: '👩‍⚕️' },
              { num: '98%', label: 'Match Rate', icon: '🎯' },
            ].map((stat, i) => (
              <div key={i} className="bg-gradient-to-br from-[#5CAFC5]/10 to-[#5CAFC5]/5 border border-[#5CAFC5]/20 rounded-xl p-4 text-center hover:shadow-md transition-shadow">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-black text-[#5CAFC5]">{stat.num}</div>
                <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          <FeaturedStory />
          <div className="border-t-2 border-gray-200 mb-8" />
          <ArticlesSection />
          <div className="border-t-2 border-gray-200 mb-8" />
          <EventsNewsSection />
          <div className="border-t-2 border-gray-200 mb-8" />
          <JobsSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
