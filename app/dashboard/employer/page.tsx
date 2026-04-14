'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import {
  LayoutDashboard, Briefcase, Users, History, PlusCircle,
  LogOut, Home, CheckCircle, XCircle, Trash2, RefreshCw, Clock, Building2
} from 'lucide-react';
import toast from 'react-hot-toast';

type TabType = 'overview' | 'my-jobs' | 'applications' | 'history';

interface Job {
  _id: string;
  jobName: string;
  companyName: string;
  status: string;
  createdAt: string;
  location: string;
}

interface Application {
  _id: string;
  status: string;
  coverLetter: string;
  createdAt: string;
  jobId: { _id: string; jobName: string; companyName: string; status: string };
  seekerId: { _id: string; name: string; email: string; profession: string; experience: string; description: string; phoneNumber: string };
}

export default function EmployerDashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'Employer')) {
      router.push('/login?type=employer');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === 'Employer') fetchData();
  }, [user]);

  const fetchData = async () => {
    setLoadingData(true);
    try {
      const [jobsRes, appsRes] = await Promise.all([
        fetch(`/api/jobs?employerId=${user?.userId}&status=all`),
        fetch('/api/applications'),
      ]);
      const [jobsData, appsData] = await Promise.all([jobsRes.json(), appsRes.json()]);
      setJobs(jobsData.jobs || []);
      setApplications(appsData.applications || []);
    } catch {
      toast.error('Failed to load data');
    } finally {
      setLoadingData(false);
    }
  };

  const handleAppAction = async (appId: string, status: 'Accepted' | 'Rejected') => {
    const confirmMsg = status === 'Accepted'
      ? 'Accept this applicant? This will close the job.'
      : 'Reject this application?';
    if (!confirm(confirmMsg)) return;
    try {
      const res = await fetch(`/api/applications/${appId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        fetchData();
      } else {
        toast.error(data.error || 'Action failed');
      }
    } catch {
      toast.error('Network error');
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    if (!confirm('Delete this job?')) return;
    try {
      const res = await fetch(`/api/jobs/${jobId}`, { method: 'DELETE' });
      if (res.ok) { toast.success('Job deleted'); fetchData(); }
      else toast.error('Failed to delete');
    } catch { toast.error('Network error'); }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    router.push('/');
  };

  if (loading || !user) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#5CAFC5]" />
    </div>
  );

  const activeJobs = jobs.filter(j => j.status === 'Approved');
  const pendingJobs = jobs.filter(j => j.status === 'Pending Approval');
  const closedJobs = jobs.filter(j => j.status === 'Closed');
  const pendingApps = applications.filter(a => a.status === 'Pending');

  const navItems: { id: TabType; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'my-jobs', label: 'My Jobs', icon: Briefcase, badge: pendingJobs.length },
    { id: 'applications', label: 'Applications', icon: Users, badge: pendingApps.length },
    { id: 'history', label: 'Job History', icon: History },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-xl font-black">
            <span className="text-[#5CAFC5]">HEALTHE</span>CAREER
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <Building2 className="w-4 h-4 text-[#F8B22E]" />
            <span className="text-xs text-gray-400">Employer Portal</span>
          </div>
          <p className="text-sm text-gray-300 mt-2 font-medium truncate">{user.name}</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? 'bg-[#5CAFC5] text-white shadow-lg'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
                {item.badge ? (
                  <span className="ml-auto bg-[#F8B22E] text-white text-xs px-1.5 py-0.5 rounded-full">{item.badge}</span>
                ) : null}
              </button>
            );
          })}

          <div className="pt-2">
            <Link
              href="/post-job"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-[#F8B22E] text-white hover:bg-[#e5a327] transition-all shadow-lg"
            >
              <PlusCircle className="w-4 h-4" />
              Post New Job
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-2">
          <Link
            href="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-all"
          >
            <Home className="w-4 h-4" /> Back to Home
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/30 transition-all"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="bg-gray-900 border-b border-gray-800 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h2 className="font-bold text-lg capitalize">
              {activeTab === 'overview' ? 'Dashboard Overview' :
               activeTab === 'my-jobs' ? 'My Posted Jobs' :
               activeTab === 'applications' ? 'Applications Received' : 'Job History'}
            </h2>
            <p className="text-xs text-gray-400">Employer: {user.name}</p>
          </div>
          <button onClick={fetchData} className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors">
            <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'overview' && (
            <div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Active Jobs', value: activeJobs.length, color: 'from-[#5CAFC5] to-[#4a9fb5]', icon: Briefcase },
                  { label: 'Pending Approval', value: pendingJobs.length, color: 'from-[#F8B22E] to-[#e5a327]', icon: Clock },
                  { label: 'Applications', value: applications.length, color: 'from-purple-500 to-purple-700', icon: Users },
                  { label: 'Closed Jobs', value: closedJobs.length, color: 'from-gray-600 to-gray-700', icon: History },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className={`bg-gradient-to-br ${stat.color} rounded-2xl p-5 shadow-xl`}>
                      <Icon className="w-6 h-6 text-white/70 mb-3" />
                      <div className="text-3xl font-black text-white">{stat.value}</div>
                      <div className="text-white/70 text-sm">{stat.label}</div>
                    </div>
                  );
                })}
              </div>

              {pendingApps.length > 0 && (
                <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
                  <h3 className="font-bold text-lg mb-4">New Applications Awaiting Review</h3>
                  <div className="space-y-3">
                    {pendingApps.slice(0, 5).map(app => (
                      <div key={app._id} className="flex items-center justify-between bg-gray-800 rounded-xl p-4">
                        <div>
                          <p className="font-semibold text-sm">{app.seekerId?.name}</p>
                          <p className="text-xs text-gray-400">Applied for: {app.jobId?.jobName}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => handleAppAction(app._id, 'Accepted')} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors">
                            <CheckCircle className="w-3 h-3" /> Accept
                          </button>
                          <button onClick={() => handleAppAction(app._id, 'Rejected')} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors">
                            <XCircle className="w-3 h-3" /> Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'my-jobs' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Link href="/post-job" className="bg-[#F8B22E] text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-[#e5a327] transition-colors flex items-center gap-2">
                  <PlusCircle className="w-4 h-4" /> Post New Job
                </Link>
              </div>
              {jobs.filter(j => j.status !== 'Closed').map(job => (
                <div key={job._id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white">{job.jobName}</h3>
                    <p className="text-sm text-gray-400">{job.companyName} • {job.location}</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(job.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      job.status === 'Approved' ? 'bg-green-900/50 text-green-400' : 'bg-amber-900/50 text-amber-400'
                    }`}>
                      {job.status}
                    </span>
                    <button onClick={() => handleDeleteJob(job._id)} className="bg-red-600/80 hover:bg-red-600 text-white p-2 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {jobs.filter(j => j.status !== 'Closed').length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No active jobs yet</p>
                  <Link href="/post-job" className="text-[#5CAFC5] hover:underline text-sm mt-2 inline-block">Post your first job →</Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="space-y-4">
              {applications.filter(a => a.status !== 'Deleted').map(app => (
                <div key={app._id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-white">{app.seekerId?.name}</h3>
                      <p className="text-sm text-[#5CAFC5]">{app.seekerId?.profession || 'Healthcare Professional'}</p>
                      <p className="text-xs text-gray-400">{app.seekerId?.email}</p>
                      {app.seekerId?.phoneNumber && <p className="text-xs text-gray-400">{app.seekerId.phoneNumber}</p>}
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold flex-shrink-0 ${
                      app.status === 'Accepted' ? 'bg-green-900/50 text-green-400' :
                      app.status === 'Rejected' ? 'bg-red-900/50 text-red-400' :
                      'bg-amber-900/50 text-amber-400'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-3 mb-3 text-xs">
                    <p className="text-gray-400 mb-1">Applied for: <span className="text-white font-medium">{app.jobId?.jobName}</span></p>
                    {app.seekerId?.experience && <p className="text-gray-400">Experience: <span className="text-gray-300">{app.seekerId.experience}</span></p>}
                    {app.seekerId?.description && <p className="text-gray-400 mt-1">Bio: <span className="text-gray-300">{app.seekerId.description}</span></p>}
                    {app.coverLetter && <p className="text-gray-400 mt-2">Cover: <span className="text-gray-300 italic">&quot;{app.coverLetter}&quot;</span></p>}
                  </div>
                  {app.status === 'Pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleAppAction(app._id, 'Accepted')} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors">
                        <CheckCircle className="w-3.5 h-3.5" /> Accept & Close Job
                      </button>
                      <button onClick={() => handleAppAction(app._id, 'Rejected')} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors">
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {applications.length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No applications received yet</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-4">
              <p className="text-gray-400 text-sm mb-4">Jobs that have been filled or closed</p>
              {closedJobs.map(job => (
                <div key={job._id} className="bg-gray-900 border border-gray-700 rounded-2xl p-5 flex items-center justify-between opacity-75">
                  <div>
                    <h3 className="font-bold text-white">{job.jobName}</h3>
                    <p className="text-sm text-gray-400">{job.companyName} • {job.location}</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(job.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full font-semibold bg-gray-700 text-gray-400">Closed/Filled</span>
                </div>
              ))}
              {closedJobs.length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <History className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No closed jobs yet</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
