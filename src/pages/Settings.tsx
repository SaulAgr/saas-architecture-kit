import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';
import { User as UserIcon, Lock, Sliders, Save, CheckCircle2, AlertCircle } from 'lucide-react';

type Tab = 'profile' | 'security' | 'preferences';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [user, setUser] = useState<User | null>(null);
  
  // Profile State
  const [fullName, setFullName] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  // Security State
  const [newPassword, setNewPassword] = useState('');
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (user) {
        // Attempt to fetch profile if it exists
        const { data } = await supabase.from('profiles').select('full_name').eq('id', user.id).single();
        if (data && data.full_name) {
          setFullName(data.full_name);
        }
      }
    };
    loadUser();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSavingProfile(true);
    setProfileMessage(null);

    const { error } = await supabase
      .from('profiles')
      .upsert({ id: user.id, full_name: fullName, updated_at: new Date().toISOString() });

    setIsSavingProfile(false);
    if (error) {
      setProfileMessage({ type: 'error', text: 'Failed to update profile. Ensure the database table exists.' });
    } else {
      setProfileMessage({ type: 'success', text: 'Profile updated successfully.' });
      setTimeout(() => setProfileMessage(null), 3000);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setPasswordMessage({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }
    
    setIsSavingPassword(true);
    setPasswordMessage(null);

    const { error } = await supabase.auth.updateUser({ password: newPassword });

    setIsSavingPassword(false);
    if (error) {
      setPasswordMessage({ type: 'error', text: error.message });
    } else {
      setNewPassword('');
      setPasswordMessage({ type: 'success', text: 'Password updated successfully.' });
      setTimeout(() => setPasswordMessage(null), 3000);
    }
  };

  return (
    <DashboardLayout title="Settings">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Workspace Settings</h2>
        <p className="text-white/60">Manage your account settings and preferences.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Navigation Sidebar / Tabs */}
        <div className="w-full md:w-64 shrink-0">
          <nav className="flex md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 hide-scrollbar">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'profile' ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <UserIcon size={18} /> General Profile
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'security' ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Lock size={18} /> Security
            </button>
            <button
              onClick={() => setActiveTab('preferences')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'preferences' ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sliders size={18} /> Preferences
            </button>
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 max-w-2xl">
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden glass">
                <div className="p-6 border-b border-white/10">
                  <h3 className="text-lg font-medium mb-1">Personal Information</h3>
                  <p className="text-sm text-white/50">Update your basic profile details.</p>
                </div>
                <div className="p-6">
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Email Address</label>
                      <input
                        type="email"
                        disabled
                        value={user?.email || ''}
                        className="block w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white/50 cursor-not-allowed sm:text-sm"
                      />
                      <p className="mt-2 text-xs text-white/40">Your email address is managed by your authentication provider.</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="block w-full appearance-none rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-white/30 focus:border-white/30 focus:outline-none focus:ring-0 sm:text-sm transition-colors"
                      />
                    </div>

                    {profileMessage && (
                      <div className={`flex items-center gap-2 text-sm p-3 rounded-lg border ${
                        profileMessage.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                      }`}>
                        {profileMessage.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                        {profileMessage.text}
                      </div>
                    )}

                    <div className="pt-4 flex justify-end">
                      <button
                        type="submit"
                        disabled={isSavingProfile}
                        className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-white/90 disabled:opacity-50 transition-colors"
                      >
                        <Save size={16} />
                        {isSavingProfile ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden glass">
                <div className="p-6 border-b border-white/10">
                  <h3 className="text-lg font-medium mb-1">Update Password</h3>
                  <p className="text-sm text-white/50">Ensure your account is using a long, random password to stay secure.</p>
                </div>
                <div className="p-6">
                  <form onSubmit={handleUpdatePassword} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="block w-full appearance-none rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-white/30 focus:border-white/30 focus:outline-none focus:ring-0 sm:text-sm transition-colors"
                      />
                    </div>

                    {passwordMessage && (
                      <div className={`flex items-center gap-2 text-sm p-3 rounded-lg border ${
                        passwordMessage.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                      }`}>
                        {passwordMessage.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                        {passwordMessage.text}
                      </div>
                    )}

                    <div className="pt-4 flex justify-end">
                      <button
                        type="submit"
                        disabled={isSavingPassword || !newPassword}
                        className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-white/90 disabled:opacity-50 transition-colors"
                      >
                        <Lock size={16} />
                        {isSavingPassword ? 'Updating...' : 'Update Password'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* PREFERENCES TAB */}
          {activeTab === 'preferences' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden glass">
                <div className="p-6 border-b border-white/10">
                  <h3 className="text-lg font-medium mb-1">Appearance</h3>
                  <p className="text-sm text-white/50">Customize the look and feel of your workspace.</p>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium">Dark Mode</h4>
                      <p className="text-xs text-white/50 mt-1">This boilerplate uses a native dark mode aesthetic.</p>
                    </div>
                    <div className="bg-white/10 px-3 py-1.5 rounded-md border border-white/10 text-xs font-medium text-white/60">
                      Forced Active
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden glass">
                <div className="p-6 border-b border-white/10">
                  <h3 className="text-lg font-medium mb-1">Email Notifications</h3>
                  <p className="text-sm text-white/50">Manage what emails you receive from us.</p>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-sm font-medium">Product Updates</h4>
                      <p className="text-xs text-white/50 mt-1">Receive emails about new features and improvements.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white/40"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium">Security Alerts</h4>
                      <p className="text-xs text-white/50 mt-1">Get notified about important security events.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-not-allowed opacity-50">
                      <input type="checkbox" className="sr-only peer" disabled checked />
                      <div className="w-11 h-6 bg-white/40 rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:translate-x-full"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
