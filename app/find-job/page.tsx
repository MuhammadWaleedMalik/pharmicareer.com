'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PageLayout from '@/components/PageLayout';
import { Search, MapPin, DollarSign, Clock, Briefcase, Building2, ChevronRight, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';

interface Job {
  _id: string;
  jobName: string;
  description: string;
  workingHours: string;
  salaryDescription: string;
  companyName: string;
  experienceRequired: string;
  location: string;
  category: string;
  status: string;
  createdAt: string;
  employerId: { name: string; companyName: string };
}

function FindJobContent() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Clinical', 'Research', 'Regulatory', 'Sales', 'Medical', 'Pharmacovigilance', 'Medical Writing', 'General'];

  const fetchJobs = async (q = '', cat = '') => {
    setLoading(true);
    try {
      let url = '/api/jobs';
      const params = new URLSearchParams();
      if (q) params.set('search', q);
      if (params.toString()) url += '?' + params.toString();
      const res = await fetch(url);
      const data = await res.json();
      let result = data.jobs || [];
      if (cat && cat !== 'All') {
        result = result.filter((j: Job) =>
          j.category?.toLowerCase().includes(cat.toLowerCase()) ||
          j.jobName?.toLowerCase().includes(cat.toLowerCase())
        );
      }
      setJobs(result);
    } catch {
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(initialSearch, activeCategory);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs(search, activeCategory);
  };

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    fetchJobs(search, cat);
  };

  const handleApply = async () => {
    if (!user) {
      toast.error('Please log in as a Job Seeker to apply');
      router.push('/login');
      return;
    }
    if (user.role !== 'JobSeeker') {
      toast.error('Only Job Seekers can apply to jobs');
      return;
    }
    if (!selectedJob) return;

    setApplying(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId: selectedJob._id, coverLetter }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Application submitted successfully! 🎉');
        setShowModal(false);
        setCoverLetter('');
        setSelectedJob(null);
      } else {
        toast.error(data.error || 'Failed to apply');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setApplying(false);
    }
  };

  return (
    <>
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Job title, company, or keyword..."
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#5CAFC5] text-sm transition-colors"
          />
        </div>
        <button type="submit" className="bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-md">
          <Search className="w-4 h-4" /> Search
        </button>
      </form>

      {/* Category Filter */}
      <div className="flex items-center gap-2 mb-5 flex-wrap">
        <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-[#5CAFC5] text-white shadow-sm'
                : 'border border-gray-200 text-gray-600 hover:border-[#5CAFC5] hover:text-[#5CAFC5]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-100 animate-pulse rounded-2xl h-52" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-600 mb-2">No jobs found</h3>
          <p className="text-gray-500 text-sm mb-4">Try a different search term or category</p>
          <button
            onClick={() => { setSearch(''); setActiveCategory('All'); fetchJobs('', 'All'); }}
            className="text-[#5CAFC5] hover:underline text-sm font-semibold"
          >
            Clear filters →
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4 font-medium">
            Showing <strong className="text-gray-700">{jobs.length}</strong> approved job{jobs.length !== 1 ? 's' : ''}
            {search && <span> for &quot;<em>{search}</em>&quot;</span>}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobs.map(job => (
              <div key={job._id} className="border border-gray-200 rounded-2xl p-5 hover:shadow-xl hover:border-[#5CAFC5] transition-all duration-300 group bg-white flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div className="bg-[#5CAFC5]/10 p-2.5 rounded-xl">
                    <Briefcase className="w-5 h-5 text-[#5CAFC5]" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Live</span>
                    {job.category && (
                      <span className="bg-[#5CAFC5]/10 text-[#5CAFC5] text-[10px] px-2 py-0.5 rounded-full font-medium">{job.category}</span>
                    )}
                  </div>
                </div>

                <h3 className="font-bold text-gray-800 mb-1 group-hover:text-[#5CAFC5] transition-colors leading-snug text-sm">{job.jobName}</h3>
                <p className="text-[#5CAFC5] text-xs font-semibold mb-2 flex items-center gap-1">
                  <Building2 className="w-3 h-3" /> {job.companyName}
                </p>
                <p className="text-gray-500 text-xs line-clamp-2 mb-3 flex-1 leading-relaxed">{job.description}</p>

                <div className="space-y-1 mb-4 text-xs text-gray-500 border-t border-gray-100 pt-3">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#5CAFC5]" />
                    <span>{job.location || 'Remote / Flexible'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3 h-3 text-[#5CAFC5]" />
                    <span>{job.salaryDescription}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-[#5CAFC5]" />
                    <span>{job.workingHours}</span>
                  </div>
                </div>

                <button
                  onClick={() => { setSelectedJob(job); setShowModal(true); }}
                  className="w-full bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] text-white py-2.5 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Apply Now <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Apply Modal */}
      {showModal && selectedJob && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] p-6 rounded-t-2xl text-white">
              <h3 className="text-xl font-bold mb-1">Apply for Position</h3>
              <p className="text-white/80 text-sm font-medium">{selectedJob.jobName}</p>
              <p className="text-white/60 text-xs">{selectedJob.companyName}</p>
            </div>

            <div className="p-6">
              {/* Job Details */}
              <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                {[
                  { label: 'Salary', value: selectedJob.salaryDescription },
                  { label: 'Experience', value: selectedJob.experienceRequired },
                  { label: 'Hours', value: selectedJob.workingHours },
                  { label: 'Location', value: selectedJob.location || 'Remote' },
                ].map((d, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                    <p className="text-gray-400 mb-0.5">{d.label}</p>
                    <p className="font-semibold text-gray-700">{d.value}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="bg-blue-50 rounded-xl p-3 mb-5 text-xs text-gray-600 leading-relaxed border border-blue-100">
                <p className="font-semibold text-gray-700 mb-1">About the Role</p>
                {selectedJob.description}
              </div>

              {/* Cover Letter */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Cover Letter <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <textarea
                  value={coverLetter}
                  onChange={e => setCoverLetter(e.target.value)}
                  rows={4}
                  placeholder="Explain why you're a great fit for this role..."
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5CAFC5] resize-none transition-colors"
                />
              </div>

              {!user && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-xs text-amber-700">
                  ⚠️ You need to <strong>log in as a Job Seeker</strong> to apply.
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => { setShowModal(false); setCoverLetter(''); setSelectedJob(null); }}
                  className="flex-1 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="flex-1 bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] text-white py-2.5 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-60 shadow-md"
                >
                  {applying ? 'Submitting...' : '🚀 Submit Application'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function FindJobPage() {
  return (
    <PageLayout
      title="Find Healthcare Jobs"
      subtitle="Browse thousands of approved healthcare and pharmaceutical positions"
      breadcrumb="Job Search"
    >
      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-100 animate-pulse rounded-2xl h-52" />)}
        </div>
      }>
        <FindJobContent />
      </Suspense>
    </PageLayout>
  );
}
