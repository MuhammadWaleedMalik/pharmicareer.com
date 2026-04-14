'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { User, Mail, Lock, Phone, Building2, Briefcase, Eye, EyeOff, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get('role') === 'Employer' ? 'Employer' : 'JobSeeker';
  const [activeTab, setActiveTab] = useState<'JobSeeker' | 'Employer'>(defaultRole as 'JobSeeker' | 'Employer');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', password: '', phoneNumber: '',
    description: '', experience: '', profession: '', companyName: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      toast.error('Name, email, and password are required');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, role: activeTab }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Account created! Please log in. 🎉');
        router.push(`/login${activeTab === 'Employer' ? '?type=employer' : ''}`);
      } else {
        toast.error(data.error || 'Signup failed');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fields = {
    JobSeeker: [
      { name: 'name', label: 'Full Name', placeholder: 'John Smith', icon: User, required: true },
      { name: 'email', label: 'Email Address', placeholder: 'john@email.com', type: 'email', icon: Mail, required: true },
      { name: 'phoneNumber', label: 'Phone Number', placeholder: '+44 7xxx xxxxxx', icon: Phone },
      { name: 'profession', label: 'Profession / Job Title', placeholder: 'e.g. Clinical Research Associate', icon: Briefcase },
      { name: 'experience', label: 'Years of Experience', placeholder: 'e.g. 5 years in pharma', icon: Briefcase },
    ],
    Employer: [
      { name: 'name', label: 'Contact Name', placeholder: 'Jane Doe', icon: User, required: true },
      { name: 'email', label: 'Business Email', placeholder: 'hr@company.com', type: 'email', icon: Mail, required: true },
      { name: 'companyName', label: 'Company Name', placeholder: 'PharmaCorp Ltd', icon: Building2 },
      { name: 'phoneNumber', label: 'Phone Number', placeholder: '+44 7xxx xxxxxx', icon: Phone },
      { name: 'profession', label: 'Industry / Specialisation', placeholder: 'e.g. Pharmaceutical Manufacturing', icon: Briefcase },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#5CAFC5]/10 via-white to-[#F8B22E]/10 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-4xl font-black tracking-tight">
              <span className="text-[#5CAFC5]">HEALTHE</span>
              <span className="text-gray-700">CAREER</span>
            </h1>
          </Link>
          <p className="text-gray-500 text-sm mt-2">Create your free account</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Tabs */}
          <div className="flex">
            <button
              onClick={() => setActiveTab('JobSeeker')}
              className={`flex-1 py-4 text-center text-sm font-bold transition-colors ${activeTab === 'JobSeeker' ? 'bg-[#5CAFC5] text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            >
              👤 Job Seeker
            </button>
            <button
              onClick={() => setActiveTab('Employer')}
              className={`flex-1 py-4 text-center text-sm font-bold transition-colors ${activeTab === 'Employer' ? 'bg-[#F8B22E] text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
            >
              🏢 Employer
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 gap-4">
              {fields[activeTab].map((field) => {
                const Icon = field.icon;
                return (
                  <div key={field.name}>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                      {field.label}{field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    <div className="relative">
                      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        name={field.name}
                        type={(field as { type?: string }).type || 'text'}
                        value={(form as Record<string, string>)[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                      />
                    </div>
                  </div>
                );
              })}

              {/* Bio / Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                  {activeTab === 'Employer' ? 'Company Description' : 'Professional Bio (optional)'}
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder={activeTab === 'Employer' ? 'Brief description of your company and what you do...' : 'Tell us about your background and expertise...'}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5CAFC5] resize-none transition-colors"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    name="password"
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min. 6 characters"
                    required
                    className="w-full pl-10 pr-10 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2">
                    {showPass ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full mt-6 py-3 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-all disabled:opacity-60 ${activeTab === 'Employer' ? 'bg-gradient-to-r from-[#F8B22E] to-[#e5a327]' : 'bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5]'}`}
            >
              {loading ? 'Creating Account...' : `Create ${activeTab === 'Employer' ? 'Employer' : 'Job Seeker'} Account`}
              <ChevronRight className="w-4 h-4" />
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{' '}
              <Link href="/login" className="text-[#5CAFC5] font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#5CAFC5]" /></div>}>
      <SignupContent />
    </Suspense>
  );
}
