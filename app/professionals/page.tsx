'use client';

import { useState, useEffect } from 'react';
import PageLayout from '@/components/PageLayout';
import { Building2, User, Briefcase, Star, Search } from 'lucide-react';
import toast from 'react-hot-toast';

interface UserProfile {
  _id: string;
  name: string;
  email: string;
  role: string;
  profession: string;
  experience: string;
  description: string;
  companyName: string;
  status: string;
}

export default function ProfessionalsPage() {
  const [employers, setEmployers] = useState<UserProfile[]>([]);
  const [seekers, setSeekers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'seekers' | 'employers'>('seekers');
  const [search, setSearch] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/users?role=Employer').then(r => r.json()),
      fetch('/api/users?role=JobSeeker').then(r => r.json()),
    ])
      .then(([empData, seekData]) => {
        setEmployers(empData.users || []);
        setSeekers(seekData.users || []);
      })
      .catch(() => toast.error('Failed to load professionals'))
      .finally(() => setLoading(false));
  }, []);

  const filterUsers = (users: UserProfile[]) =>
    users.filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      (u.profession || '').toLowerCase().includes(search.toLowerCase()) ||
      (u.companyName || '').toLowerCase().includes(search.toLowerCase())
    );

  const initials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const colors = [
    'from-[#5CAFC5] to-[#4a9fb5]',
    'from-[#F8B22E] to-[#e5a327]',
    'from-purple-500 to-purple-600',
    'from-green-500 to-green-600',
    'from-rose-500 to-rose-600',
    'from-indigo-500 to-indigo-600',
  ];

  return (
    <PageLayout
      title="Healthcare Professionals"
      subtitle="Explore our community of employers and job seekers"
      breadcrumb="Community"
    >
      {/* Tab Toggle */}
      <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('seekers')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'seekers' ? 'bg-[#5CAFC5] text-white shadow-md' : 'text-gray-600 hover:text-gray-800'}`}
        >
          <User className="w-4 h-4 inline mr-1.5" />
          Job Seekers ({seekers.length})
        </button>
        <button
          onClick={() => setActiveTab('employers')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'employers' ? 'bg-[#F8B22E] text-white shadow-md' : 'text-gray-600 hover:text-gray-800'}`}
        >
          <Building2 className="w-4 h-4 inline mr-1.5" />
          Employers ({employers.length})
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={activeTab === 'seekers' ? 'Search by name, profession...' : 'Search by name, company...'}
          className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-100 animate-pulse rounded-2xl h-44" />)}
        </div>
      ) : activeTab === 'seekers' ? (
        /* Job Seekers Section */
        <div>
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
            <div className="bg-[#5CAFC5]/10 p-2 rounded-xl">
              <User className="w-5 h-5 text-[#5CAFC5]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Healthcare Job Seekers</h2>
              <p className="text-xs text-gray-500">Qualified professionals actively seeking positions</p>
            </div>
          </div>
          {filterUsers(seekers).length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <User className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>{search ? 'No results found' : 'No job seekers registered yet'}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterUsers(seekers).map((s, i) => (
                <div key={s._id} className="border border-gray-200 rounded-2xl p-5 hover:border-[#5CAFC5] hover:shadow-lg transition-all group">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`bg-gradient-to-br ${colors[i % colors.length]} w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-base flex-shrink-0 shadow-md`}>
                      {initials(s.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-800 text-sm group-hover:text-[#5CAFC5] transition-colors truncate">{s.name}</h3>
                      {s.profession && (
                        <p className="text-[#5CAFC5] text-xs font-medium truncate">{s.profession}</p>
                      )}
                    </div>
                  </div>
                  {s.experience && (
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
                      <Briefcase className="w-3 h-3" />
                      <span>{s.experience}</span>
                    </div>
                  )}
                  {s.description && (
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{s.description}</p>
                  )}
                  {!s.profession && !s.experience && !s.description && (
                    <p className="text-xs text-gray-400 italic">Healthcare Professional</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Employers Section */
        <div>
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-200">
            <div className="bg-[#F8B22E]/10 p-2 rounded-xl">
              <Building2 className="w-5 h-5 text-[#F8B22E]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Healthcare Employers</h2>
              <p className="text-xs text-gray-500">Companies and organisations offering positions</p>
            </div>
          </div>
          {filterUsers(employers).length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <Building2 className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>{search ? 'No results found' : 'No employers registered yet'}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterUsers(employers).map((emp, i) => (
                <div key={emp._id} className="border border-gray-200 rounded-2xl p-5 hover:border-[#F8B22E] hover:shadow-lg transition-all group">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-[#F8B22E]/10 w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      🏢
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-800 text-sm group-hover:text-[#F8B22E] transition-colors">{emp.companyName || emp.name}</h3>
                      <p className="text-gray-500 text-xs truncate">Contact: {emp.name}</p>
                    </div>
                  </div>
                  {emp.profession && (
                    <div className="flex items-center gap-1.5 text-xs mb-2">
                      <Star className="w-3 h-3 text-[#F8B22E]" />
                      <span className="text-gray-600">{emp.profession}</span>
                    </div>
                  )}
                  {emp.description && (
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{emp.description}</p>
                  )}
                  {!emp.description && (
                    <p className="text-xs text-gray-400 italic">Healthcare Employer</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </PageLayout>
  );
}
