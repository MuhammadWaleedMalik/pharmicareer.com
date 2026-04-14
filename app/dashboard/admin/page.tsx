'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import {
  LayoutDashboard, Users, Briefcase, CheckCircle, XCircle,
  LogOut, Home, Shield, Ban, Trash2, Eye, ChevronRight, RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

type TabType = 'overview' | 'jobs' | 'users';

interface Job {
  _id: string;
  jobName: string;
  companyName: string;
  status: string;
  createdAt: string;
  employerId: { name: string; email: string };
}

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  profession: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'Admin')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === 'Admin') {
      fetchData();
    }
  }, [user, activeTab]);

  const fetchData = async () => {
    setLoadingData(true);
    try {
      const [jobsRes, usersRes] = await Promise.all([
        fetch('/api/jobs?status=all'),
        fetch('/api/users'),
      ]);
      const [jobsData, usersData] = await Promise.all([jobsRes.json(), usersRes.json()]);
      setJobs(jobsData.jobs || []);
      setUsers(usersData.users || []);
    } catch {
      toast.error('Failed to load data');
    } finally {
      setLoadingData(false);
    }
  };

  const handleJobStatus = async (jobId: string, status: string) => {
    try {
      const res = await fetch(`/api/jobs/${jobId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        toast.success(`Job ${status === 'Approved' ? 'approved' : 'disapproved'} successfully!`);
        fetchData();
      } else {
        toast.error('Failed to update job');
      }
    } catch {
      toast.error('Network error');
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    if (!confirm('Delete this job permanently?')) return;
    try {
      const res = await fetch(`/api/jobs/${jobId}`, { method: 'DELETE' });
      if (res.ok) { toast.success('Job deleted'); fetchData(); }
      else toast.error('Failed to delete job');
    } catch { toast.error('Network error'); }
  };

  const handleUserStatus = async (userId: string, status: string) => {
    if (!confirm(`${status === 'Deleted' ? 'Delete' : 'Ban/Unban'} this user?`)) return;
    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) { toast.success('User updated'); fetchData(); }
      else toast.error('Failed to update user');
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

  const pendingJobs = jobs.filter(j => j.status === 'Pending Approval');
  const approvedJobs = jobs.filter(j => j.status === 'Approved');
  const closedJobs = jobs.filter(j => j.status === 'Closed');
  const employers = users.filter(u => u.role === 'Employer');
  const seekers = users.filter(u => u.role === 'JobSeeker');

  const navItems: { id: TabType; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'jobs', label: 'Manage Jobs', icon: Briefcase },
    { id: 'users', label: 'Manage Users', icon: Users },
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
            <Shield className="w-4 h-4 text-[#F8B22E]" />
            <span className="text-xs text-gray-400">Admin Dashboard</span>
          </div>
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
                {item.id === 'jobs' && pendingJobs.length > 0 && (
                  <span className="ml-auto bg-[#F8B22E] text-white text-xs px-1.5 py-0.5 rounded-full">{pendingJobs.length}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-2">
          <Link
            href="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-all"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="bg-gray-900 border-b border-gray-800 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h2 className="font-bold text-white text-lg capitalize">{activeTab === 'overview' ? 'Dashboard Overview' : activeTab === 'jobs' ? 'Manage Jobs' : 'Manage Users'}</h2>
            <p className="text-xs text-gray-400">Welcome, Admin</p>
          </div>
          <button onClick={fetchData} className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors">
            <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>

        <div className="p-8">
          {/* Overview */}
          {activeTab === 'overview' && (
            <div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Total Jobs', value: jobs.length, icon: Briefcase, color: 'from-[#5CAFC5] to-[#4a9fb5]' },
                  { label: 'Pending Review', value: pendingJobs.length, icon: Eye, color: 'from-[#F8B22E] to-[#e5a327]' },
                  { label: 'Total Employers', value: employers.length, icon: Users, color: 'from-purple-500 to-purple-700' },
                  { label: 'Job Seekers', value: seekers.length, icon: Users, color: 'from-green-500 to-green-700' },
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

              {/* Quick Pending Jobs */}
              {pendingJobs.length > 0 && (
                <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-[#F8B22E]" />
                    Jobs Awaiting Approval
                    <span className="bg-[#F8B22E] text-white text-xs px-2 py-0.5 rounded-full ml-2">{pendingJobs.length}</span>
                  </h3>
                  <div className="space-y-3">
                    {pendingJobs.slice(0, 5).map(job => (
                      <div key={job._id} className="flex items-center justify-between bg-gray-800 rounded-xl p-4">
                        <div>
                          <p className="font-semibold text-sm">{job.jobName}</p>
                          <p className="text-xs text-gray-400">{job.companyName} • by {job.employerId?.name}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => handleJobStatus(job._id, 'Approved')} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors">
                            <CheckCircle className="w-3 h-3" /> Approve
                          </button>
                          <button onClick={() => handleDeleteJob(job._id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors">
                            <XCircle className="w-3 h-3" /> Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {pendingJobs.length > 5 && (
                    <button onClick={() => setActiveTab('jobs')} className="mt-3 text-[#5CAFC5] text-sm hover:underline flex items-center gap-1">
                      View all {pendingJobs.length} pending <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Jobs Tab */}
          {activeTab === 'jobs' && (
            <div>
              <div className="flex gap-4 mb-6 flex-wrap">
                {[
                  { label: 'All Jobs', count: jobs.length },
                  { label: 'Pending', count: pendingJobs.length, color: 'text-[#F8B22E]' },
                  { label: 'Approved', count: approvedJobs.length, color: 'text-green-400' },
                  { label: 'Closed', count: closedJobs.length, color: 'text-gray-400' },
                ].map(tab => (
                  <div key={tab.label} className="bg-gray-900 rounded-xl px-4 py-2.5 border border-gray-800">
                    <span className={`font-bold text-lg ${tab.color || 'text-white'}`}>{tab.count}</span>
                    <span className="text-gray-400 text-xs ml-1.5">{tab.label}</span>
                  </div>
                ))}
              </div>

              <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-800 text-xs text-gray-400 uppercase tracking-wider">
                      <th className="px-5 py-4 text-left">Job Title</th>
                      <th className="px-5 py-4 text-left hidden md:table-cell">Company</th>
                      <th className="px-5 py-4 text-left hidden lg:table-cell">Employer</th>
                      <th className="px-5 py-4 text-left">Status</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {jobs.map(job => (
                      <tr key={job._id} className="hover:bg-gray-800/50 transition-colors">
                        <td className="px-5 py-4">
                          <p className="font-medium text-sm text-white">{job.jobName}</p>
                          <p className="text-xs text-gray-500">{new Date(job.createdAt).toLocaleDateString()}</p>
                        </td>
                        <td className="px-5 py-4 hidden md:table-cell text-sm text-gray-300">{job.companyName}</td>
                        <td className="px-5 py-4 hidden lg:table-cell text-xs text-gray-400">{job.employerId?.name}</td>
                        <td className="px-5 py-4">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                            job.status === 'Approved' ? 'bg-green-900/50 text-green-400' :
                            job.status === 'Pending Approval' ? 'bg-amber-900/50 text-amber-400' :
                            'bg-gray-700 text-gray-400'
                          }`}>
                            {job.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {job.status === 'Pending Approval' && (
                              <button onClick={() => handleJobStatus(job._id, 'Approved')} className="bg-green-600 hover:bg-green-700 text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                                Approve
                              </button>
                            )}
                            {job.status === 'Approved' && (
                              <button onClick={() => handleJobStatus(job._id, 'Pending Approval')} className="bg-amber-600 hover:bg-amber-700 text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                                Revoke
                              </button>
                            )}
                            <button onClick={() => handleDeleteJob(job._id)} className="bg-red-600/80 hover:bg-red-600 text-white p-1.5 rounded-lg transition-colors">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {jobs.length === 0 && (
                  <div className="text-center py-12 text-gray-500">No jobs found</div>
                )}
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div>
              <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-800 text-xs text-gray-400 uppercase tracking-wider">
                      <th className="px-5 py-4 text-left">User</th>
                      <th className="px-5 py-4 text-left hidden md:table-cell">Role</th>
                      <th className="px-5 py-4 text-left hidden lg:table-cell">Profession</th>
                      <th className="px-5 py-4 text-left">Status</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {users.map(u => (
                      <tr key={u._id} className="hover:bg-gray-800/50 transition-colors">
                        <td className="px-5 py-4">
                          <p className="font-medium text-sm text-white">{u.name}</p>
                          <p className="text-xs text-gray-400">{u.email}</p>
                        </td>
                        <td className="px-5 py-4 hidden md:table-cell">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${u.role === 'Employer' ? 'bg-purple-900/50 text-purple-400' : 'bg-blue-900/50 text-blue-400'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-5 py-4 hidden lg:table-cell text-xs text-gray-400">{u.profession || '—'}</td>
                        <td className="px-5 py-4">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${u.status === 'Active' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleUserStatus(u._id, u.status === 'Temporarily Banned' ? 'Active' : 'Temporarily Banned')}
                              className="bg-amber-600/80 hover:bg-amber-600 text-white p-1.5 rounded-lg transition-colors"
                              title={u.status === 'Temporarily Banned' ? 'Unban' : 'Ban'}
                            >
                              <Ban className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleUserStatus(u._id, 'Deleted')}
                              className="bg-red-600/80 hover:bg-red-600 text-white p-1.5 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {users.length === 0 && (
                  <div className="text-center py-12 text-gray-500">No users found</div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
