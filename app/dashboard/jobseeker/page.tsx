'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import {
  LayoutDashboard, FileText, User, LogOut, Home,
  Edit3, Trash2, RefreshCw, Save, X, Briefcase
} from 'lucide-react';
import toast from 'react-hot-toast';

type TabType = 'overview' | 'applications' | 'profile';

interface Application {
  _id: string;
  status: string;
  coverLetter: string;
  createdAt: string;
  jobId: { _id: string; jobName: string; companyName: string; status: string; salaryDescription: string; location: string };
}

interface ProfileData {
  name: string;
  email: string;
  phoneNumber: string;
  description: string;
  experience: string;
  profession: string;
}

export default function JobSeekerDashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [applications, setApplications] = useState<Application[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [editingApp, setEditingApp] = useState<string | null>(null);
  const [editCover, setEditCover] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);
  const [profile, setProfile] = useState<ProfileData>({ name: '', email: '', phoneNumber: '', description: '', experience: '', profession: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'JobSeeker')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === 'JobSeeker') {
      fetchData();
      fetchProfile();
    }
  }, [user]);

  const fetchData = async () => {
    setLoadingData(true);
    try {
      const res = await fetch('/api/applications');
      const data = await res.json();
      setApplications(data.applications || []);
    } catch {
      toast.error('Failed to load applications');
    } finally {
      setLoadingData(false);
    }
  };

  const fetchProfile = async () => {
    if (!user || user.userId === 'admin') return;
    try {
      const res = await fetch(`/api/users/${user.userId}`);
      const data = await res.json();
      if (res.ok) {
        const u = data.user;
        setProfile({ name: u.name, email: u.email, phoneNumber: u.phoneNumber || '', description: u.description || '', experience: u.experience || '', profession: u.profession || '' });
      }
    } catch { /* ignore */ }
  };

  const handleDeleteApp = async (appId: string) => {
    if (!confirm('Delete this application?')) return;
    try {
      const res = await fetch(`/api/applications/${appId}`, { method: 'DELETE' });
      if (res.ok) { toast.success('Application deleted'); fetchData(); }
      else toast.error('Failed to delete');
    } catch { toast.error('Network error'); }
  };

  const handleEditApp = async (appId: string) => {
    try {
      const res = await fetch(`/api/applications/${appId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coverLetter: editCover }),
      });
      if (res.ok) { toast.success('Application updated!'); setEditingApp(null); fetchData(); }
      else toast.error('Failed to update');
    } catch { toast.error('Network error'); }
  };

  const handleSaveProfile = async () => {
    setSavingProfile(true);
    try {
      const res = await fetch(`/api/users/${user!.userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Profile updated successfully! ✨');
        setEditingProfile(false);
      } else {
        toast.error(data.error || 'Update failed');
      }
    } catch {
      toast.error('Network error');
    } finally {
      setSavingProfile(false);
    }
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

  const activeApps = applications.filter(a => a.status !== 'Deleted');
  const pendingApps = activeApps.filter(a => a.status === 'Pending');
  const acceptedApps = activeApps.filter(a => a.status === 'Accepted');

  const navItems: { id: TabType; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'applications', label: 'My Applications', icon: FileText },
    { id: 'profile', label: 'My Profile', icon: User },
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
            <Briefcase className="w-4 h-4 text-[#5CAFC5]" />
            <span className="text-xs text-gray-400">Job Seeker Portal</span>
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
              </button>
            );
          })}

          <div className="pt-2">
            <Link
              href="/find-job"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-[#5CAFC5] text-white hover:bg-[#4a9fb5] transition-all shadow-lg"
            >
              <Briefcase className="w-4 h-4" />
              Find New Jobs
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-2">
          <Link href="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-all">
            <Home className="w-4 h-4" /> Back to Home
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/30 transition-all">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="bg-gray-900 border-b border-gray-800 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h2 className="font-bold text-lg">
              {activeTab === 'overview' ? 'My Dashboard' : activeTab === 'applications' ? 'My Applications' : 'My Profile'}
            </h2>
            <p className="text-xs text-gray-400">Job Seeker: {user.name}</p>
          </div>
          <button onClick={fetchData} className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors">
            <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'overview' && (
            <div>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { label: 'Total Applications', value: activeApps.length, color: 'from-[#5CAFC5] to-[#4a9fb5]' },
                  { label: 'Pending Review', value: pendingApps.length, color: 'from-[#F8B22E] to-[#e5a327]' },
                  { label: 'Accepted', value: acceptedApps.length, color: 'from-green-500 to-green-700' },
                ].map((stat, i) => (
                  <div key={i} className={`bg-gradient-to-br ${stat.color} rounded-2xl p-5 shadow-xl`}>
                    <div className="text-3xl font-black text-white">{stat.value}</div>
                    <div className="text-white/70 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
                <h3 className="font-bold text-lg mb-4">Recent Applications</h3>
                {activeApps.slice(0, 5).map(app => (
                  <div key={app._id} className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0">
                    <div>
                      <p className="font-medium text-sm">{app.jobId?.jobName}</p>
                      <p className="text-xs text-gray-400">{app.jobId?.companyName}</p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      app.status === 'Accepted' ? 'bg-green-900/50 text-green-400' :
                      app.status === 'Rejected' ? 'bg-red-900/50 text-red-400' :
                      'bg-amber-900/50 text-amber-400'
                    }`}>{app.status}</span>
                  </div>
                ))}
                {activeApps.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p className="mb-2">No applications yet</p>
                    <Link href="/find-job" className="text-[#5CAFC5] hover:underline text-sm">Browse jobs →</Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="space-y-4">
              {activeApps.map(app => (
                <div key={app._id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-white">{app.jobId?.jobName}</h3>
                      <p className="text-sm text-[#5CAFC5]">{app.jobId?.companyName}</p>
                      <p className="text-xs text-gray-400">{app.jobId?.location} • {app.jobId?.salaryDescription}</p>
                      <p className="text-xs text-gray-500 mt-1">Applied: {new Date(app.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      app.status === 'Accepted' ? 'bg-green-900/50 text-green-400' :
                      app.status === 'Rejected' ? 'bg-red-900/50 text-red-400' :
                      'bg-amber-900/50 text-amber-400'
                    }`}>{app.status}</span>
                  </div>

                  {editingApp === app._id ? (
                    <div className="mt-3">
                      <textarea
                        value={editCover}
                        onChange={e => setEditCover(e.target.value)}
                        rows={3}
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#5CAFC5] resize-none"
                        placeholder="Update your cover letter..."
                      />
                      <div className="flex gap-2 mt-2">
                        <button onClick={() => handleEditApp(app._id)} className="flex items-center gap-1.5 bg-[#5CAFC5] text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#4a9fb5] transition-colors">
                          <Save className="w-3 h-3" /> Save
                        </button>
                        <button onClick={() => setEditingApp(null)} className="flex items-center gap-1.5 bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg text-xs hover:bg-gray-600 transition-colors">
                          <X className="w-3 h-3" /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    app.coverLetter && (
                      <p className="text-xs text-gray-400 bg-gray-800 rounded-lg px-3 py-2 italic mt-2">
                        &quot;{app.coverLetter}&quot;
                      </p>
                    )
                  )}

                  {app.status === 'Pending' && (
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => { setEditingApp(app._id); setEditCover(app.coverLetter); }}
                        className="flex items-center gap-1.5 bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                      >
                        <Edit3 className="w-3 h-3" /> Edit Cover Letter
                      </button>
                      <button onClick={() => handleDeleteApp(app._id)} className="flex items-center gap-1.5 bg-red-600/80 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {activeApps.length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="mb-2">No applications yet</p>
                  <Link href="/find-job" className="text-[#5CAFC5] hover:underline text-sm">Browse and apply to jobs →</Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="max-w-2xl">
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg">My Profile</h3>
                  {!editingProfile ? (
                    <button onClick={() => setEditingProfile(true)} className="flex items-center gap-1.5 bg-[#5CAFC5] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#4a9fb5] transition-colors">
                      <Edit3 className="w-3.5 h-3.5" /> Edit Profile
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={handleSaveProfile} disabled={savingProfile} className="flex items-center gap-1.5 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors disabled:opacity-60">
                        <Save className="w-3.5 h-3.5" /> {savingProfile ? 'Saving...' : 'Save'}
                      </button>
                      <button onClick={() => { setEditingProfile(false); fetchProfile(); }} className="flex items-center gap-1.5 bg-gray-700 text-gray-300 px-4 py-2 rounded-xl text-sm hover:bg-gray-600 transition-colors">
                        <X className="w-3.5 h-3.5" /> Cancel
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    { key: 'name', label: 'Full Name', type: 'text' },
                    { key: 'email', label: 'Email', type: 'email', disabled: true },
                    { key: 'phoneNumber', label: 'Phone Number', type: 'text' },
                    { key: 'profession', label: 'Profession', type: 'text' },
                    { key: 'experience', label: 'Experience', type: 'text' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider">{field.label}</label>
                      <input
                        type={field.type}
                        value={(profile as Record<string, string>)[field.key]}
                        onChange={e => setProfile(p => ({ ...p, [field.key]: e.target.value }))}
                        disabled={!editingProfile || field.disabled}
                        className={`w-full px-4 py-2.5 rounded-xl text-sm border ${
                          editingProfile && !field.disabled
                            ? 'bg-gray-800 border-gray-600 text-white focus:outline-none focus:border-[#5CAFC5]'
                            : 'bg-gray-800/50 border-gray-700 text-gray-400'
                        } transition-colors`}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider">Professional Bio</label>
                    <textarea
                      value={profile.description}
                      onChange={e => setProfile(p => ({ ...p, description: e.target.value }))}
                      disabled={!editingProfile}
                      rows={4}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border resize-none ${
                        editingProfile
                          ? 'bg-gray-800 border-gray-600 text-white focus:outline-none focus:border-[#5CAFC5]'
                          : 'bg-gray-800/50 border-gray-700 text-gray-400'
                      } transition-colors`}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
