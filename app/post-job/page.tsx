'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PageLayout from '@/components/PageLayout';
import { PlusCircle, Building2, FileText, DollarSign, Clock, MapPin, Briefcase, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/lib/AuthContext';

export default function PostJobPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    jobName: '',
    description: '',
    workingHours: '',
    salaryDescription: '',
    companyName: '',
    experienceRequired: '',
    location: '',
    category: 'General',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in as an Employer');
      router.push('/login?type=employer');
      return;
    }
    if (user.role !== 'Employer') {
      toast.error('Only employers can post jobs');
      return;
    }

    const required = ['jobName', 'description', 'workingHours', 'salaryDescription', 'companyName', 'experienceRequired'];
    const missing = required.filter(f => !(form as Record<string, string>)[f].trim());
    if (missing.length > 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Job posted! Awaiting admin approval. ✅');
        router.push('/dashboard/employer');
      } else {
        toast.error(data.error || 'Failed to post job');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <PageLayout title="Post a Job">
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#5CAFC5]" />
        </div>
      </PageLayout>
    );
  }

  if (!user || user.role !== 'Employer') {
    return (
      <PageLayout title="Post a Job" subtitle="Employer access required">
        <div className="max-w-md mx-auto text-center py-16">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Employer Access Required</h2>
          <p className="text-gray-600 mb-6">Only registered employers can post jobs. Please log in or create an employer account.</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => router.push('/login?type=employer')}
              className="bg-[#5CAFC5] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-[#4a9fb5] transition-colors"
            >
              Employer Login
            </button>
            <button
              onClick={() => router.push('/signup?role=Employer')}
              className="border-2 border-[#5CAFC5] text-[#5CAFC5] px-6 py-2.5 rounded-xl font-semibold hover:bg-[#5CAFC5] hover:text-white transition-colors"
            >
              Sign Up Free
            </button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Post a Job" subtitle="Fill in the details below. Jobs require admin approval before going live." breadcrumb="Employers">
      <div className="max-w-3xl mx-auto">
        {/* Info Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-800 text-sm">Approval Required</p>
            <p className="text-amber-700 text-xs mt-0.5">Your job will be reviewed by our admin team before being published to job seekers.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                <Briefcase className="inline w-3.5 h-3.5 mr-1 text-[#5CAFC5]" /> Job Title *
              </label>
              <input
                name="jobName"
                value={form.jobName}
                onChange={handleChange}
                placeholder="e.g. Senior Clinical Research Associate"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                <Building2 className="inline w-3.5 h-3.5 mr-1 text-[#5CAFC5]" /> Company Name *
              </label>
              <input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                placeholder="Your company name"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                <MapPin className="inline w-3.5 h-3.5 mr-1 text-[#5CAFC5]" /> Location
              </label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. London, UK / Remote"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                <DollarSign className="inline w-3.5 h-3.5 mr-1 text-[#5CAFC5]" /> Salary / Compensation *
              </label>
              <input
                name="salaryDescription"
                value={form.salaryDescription}
                onChange={handleChange}
                placeholder="e.g. £45,000 - £55,000 per annum"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                <Clock className="inline w-3.5 h-3.5 mr-1 text-[#5CAFC5]" /> Working Hours *
              </label>
              <input
                name="workingHours"
                value={form.workingHours}
                onChange={handleChange}
                placeholder="e.g. Full-time, 40 hours/week"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Experience Required *</label>
              <input
                name="experienceRequired"
                value={form.experienceRequired}
                onChange={handleChange}
                placeholder="e.g. 3+ years in clinical research"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] bg-white"
              >
                {['General', 'Clinical', 'Research', 'Regulatory', 'Sales', 'Medical', 'Pharmacovigilance', 'Medical Writing'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                <FileText className="inline w-3.5 h-3.5 mr-1 text-[#5CAFC5]" /> Job Description *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={6}
                placeholder="Describe the role, requirements, responsibilities, and any other relevant details..."
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5CAFC5] resize-none transition-colors"
                required
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={() => router.push('/dashboard/employer')}
              className="px-6 py-2.5 border-2 border-gray-300 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] text-white py-2.5 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-60 shadow-lg flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              {submitting ? 'Posting...' : 'Post Job (Submit for Approval)'}
            </button>
          </div>
        </form>
      </div>
    </PageLayout>
  );
}
