'use client';

import { useState, useEffect } from 'react';
import PageLayout from '@/components/PageLayout';
import { Building2, Briefcase, MapPin, DollarSign, Clock, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import toast from 'react-hot-toast';
import Image from 'next/image';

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

export default function EmployersPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/jobs')
      .then(r => r.json())
      .then(d => setJobs(d.jobs || []))
      .catch(() => toast.error('Failed to load jobs'))
      .finally(() => setLoading(false));
  }, []);

  const benefits = [
    { icon: '🎯', title: 'Targeted Reach', desc: 'Connect directly with 48,000+ qualified healthcare professionals.' },
    { icon: '⚡', title: 'Fast Approval', desc: 'Jobs reviewed and approved within 24 hours by our expert team.' },
    { icon: '📊', title: 'Application Dashboard', desc: 'Full applicant management with accept/reject workflow.' },
    { icon: '🔒', title: 'Verified Candidates', desc: 'All job seekers complete verified profile registration.' },
  ];

  return (
    <PageLayout
      title="For Employers"
      subtitle="Hire top healthcare and pharmaceutical talent with Healthecareer"
      breadcrumb="Employers"
    >
      {/* Hero */}
      <div className="relative h-56 rounded-2xl overflow-hidden mb-10 shadow-xl">
        <Image src="/hero-banner.png" alt="Employers" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 to-gray-900/40" />
        <div className="absolute inset-0 flex items-center px-10">
          <div className="text-white">
            <h2 className="text-3xl font-black mb-2">Find Your Next Healthcare Hire</h2>
            <p className="text-white/80 mb-4 text-sm">Post jobs, review applications, and hire the best healthcare professionals all from one place.</p>
            {user?.role === 'Employer' ? (
              <Link href="/post-job" className="bg-[#F8B22E] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#e5a327] transition-colors shadow-lg text-sm inline-flex items-center gap-2">
                <PlusCircle className="w-4 h-4" /> Post a Job Now
              </Link>
            ) : (
              <Link href="/signup?role=Employer" className="bg-[#5CAFC5] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#4a9fb5] transition-colors shadow-lg text-sm inline-block">
                Create Employer Account →
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {benefits.map((b, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-5 text-center hover:border-[#5CAFC5] hover:shadow-lg transition-all">
            <div className="text-3xl mb-2">{b.icon}</div>
            <h3 className="font-bold text-gray-800 text-sm mb-1">{b.title}</h3>
            <p className="text-gray-500 text-xs">{b.desc}</p>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 mb-10 text-white">
        <h2 className="text-xl font-bold mb-6 text-center">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { step: '01', title: 'Register', desc: 'Create a free employer account in minutes.' },
            { step: '02', title: 'Post a Job', desc: 'Fill in your job details and submit for approval.' },
            { step: '03', title: 'Review Applications', desc: 'Browse applicant profiles and cover letters.' },
            { step: '04', title: 'Hire!', desc: 'Accept your ideal candidate and close the role.' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-black text-[#5CAFC5]/40 mb-1">{s.step}</div>
              <h3 className="font-bold text-white mb-1 text-sm">{s.title}</h3>
              <p className="text-gray-400 text-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Current Open Jobs from Platform */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
        <span className="text-[#5CAFC5]">💼</span> Currently Active Positions on Platform
      </h2>
      <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-6" />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <div key={i} className="bg-gray-100 animate-pulse rounded-xl h-40" />)}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No approved jobs yet. Be the first to post!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {jobs.slice(0, 6).map(job => (
            <div key={job._id} className="border border-gray-200 rounded-2xl p-4 hover:border-[#5CAFC5] hover:shadow-md transition-all">
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-4 h-4 text-[#5CAFC5]" />
                <span className="text-[#5CAFC5] text-xs font-semibold">{job.companyName}</span>
              </div>
              <h3 className="font-bold text-gray-800 text-sm mb-2">{job.jobName}</h3>
              <div className="space-y-0.5 text-xs text-gray-500">
                <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location || 'Remote'}</div>
                <div className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {job.salaryDescription}</div>
                <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> {job.workingHours}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3 justify-center">
        <Link href="/find-job" className="bg-[#5CAFC5] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#4a9fb5] transition-colors shadow-md text-sm">
          View All Jobs
        </Link>
        {(!user || user.role === 'Employer') && (
          <Link href="/post-job" className="bg-[#F8B22E] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#e5a327] transition-colors shadow-md text-sm">
            Post a Job
          </Link>
        )}
      </div>
    </PageLayout>
  );
}
