import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  LogOut,
  Crown,
  ShieldCheck,
  Ticket,
  Calendar,
  Wallet,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  Edit3,
  Key,
  RefreshCw,
  AlertCircle,
  Eye,
  EyeOff,
  Film,
} from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { UserAvatar } from '../../../components/common/UserAvatar';
import { useAuth } from '../context/AuthContext';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateUserProfile, changeUserPassword, logoutUser } = useAuth();

  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'stats' | 'account'>('profile');

  // Edit Profile form state
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editCity, setEditCity] = useState(user?.city || 'Mumbai');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Change Password form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Toast
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="text-center space-y-4">
            <User className="w-12 h-12 text-zinc-600 mx-auto" />
            <h2 className="text-xl font-bold">You are not logged in</h2>
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2.5 rounded-xl bg-red-600 font-bold text-xs text-white"
            >
              Sign In
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingProfile(true);
    try {
      await updateUserProfile({
        name: editName,
        email: editEmail,
        phone: editPhone,
        city: editCity,
      });
      showToast('Profile updated successfully!');
    } catch {
      showToast('Failed to update profile.');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      showToast('New passwords do not match.');
      return;
    }
    setIsChangingPassword(true);
    try {
      const res = await changeUserPassword({ currentPassword, newPassword });
      showToast(res.message);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (err: any) {
      showToast(err.message || 'Failed to change password.');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white">
      <Navbar />

      {/* Floating Toast */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-950 border border-emerald-500/50 px-5 py-3 rounded-2xl text-emerald-200 text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
        
        {/* User Banner Header */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
            
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <div className="relative w-20 h-20 rounded-3xl overflow-hidden border-2 border-red-500 shadow-2xl shrink-0 bg-zinc-950 flex items-center justify-center">
                <UserAvatar name={user.name} avatarUrl={user.avatarUrl} size="lg" className="w-full h-full rounded-2xl" />
                <div className="absolute bottom-0 right-0 p-1 bg-red-600 text-white rounded-tl-lg z-10">
                  <Crown className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-white">{user.name}</h1>
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                    <Crown className="w-3 h-3 text-amber-400" /> {user.memberTier}
                  </span>
                </div>
                <p className="text-xs text-zinc-400">{user.email} • {user.phone}</p>
                <p className="text-[11px] text-zinc-500 font-mono">Member since {user.joinedDate} • {user.city}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-2xl bg-zinc-950 border border-red-900/40 hover:bg-red-950/40 text-red-400 font-bold text-xs transition flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>

          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-2.5 px-4 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'profile' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" /> Edit Profile
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`py-2.5 px-4 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'security' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Key className="w-4 h-4" /> Security & Password
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`py-2.5 px-4 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'stats' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Ticket className="w-4 h-4" /> Booking Stats
          </button>
          <button
            onClick={() => setActiveTab('account')}
            className={`py-2.5 px-4 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'account' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Account Info
          </button>
        </div>

        {/* Tab 1: Edit Profile */}
        {activeTab === 'profile' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-red-600/10 text-red-500 flex items-center justify-center">
                <Edit3 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">Edit Profile Information</h2>
                <p className="text-xs text-zinc-400">Update your account name, contact details, and location preference</p>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-300">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500"
                    />
                    <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-300">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500"
                    />
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-300">Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500"
                    />
                    <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-300">Preferred City</label>
                  <div className="relative">
                    <select
                      value={editCity}
                      onChange={(e) => setEditCity(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
                    >
                      <option value="Mumbai">Mumbai</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Chennai">Chennai</option>
                    </select>
                    <MapPin className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-red-600/30 flex items-center gap-2 cursor-pointer"
                >
                  {isUpdatingProfile ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  <span>Save Profile Changes</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 2: Security & Password */}
        {activeTab === 'security' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">Change Account Password</h2>
                <p className="text-xs text-zinc-400">Ensure your account is using a strong password</p>
              </div>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-300">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-300">New Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    required
                    className="w-full pl-4 pr-10 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-300">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Repeat new password"
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isChangingPassword}
                  className="px-6 py-3 rounded-2xl bg-amber-600 hover:bg-amber-500 text-zinc-950 font-black text-xs uppercase tracking-wider transition shadow-lg shadow-amber-600/30 flex items-center gap-2 cursor-pointer"
                >
                  {isChangingPassword ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Key className="w-4 h-4" />}
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 3: Booking Statistics */}
        {activeTab === 'stats' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Ticket className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-white">Booking Activity & Statistics</h2>
                  <p className="text-xs text-zinc-400">Overview of your movie ticket history and cinema preferences</p>
                </div>
              </div>

              <button
                onClick={() => navigate('/booking-history')}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition"
              >
                View Full Dashboard
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Total Orders</span>
                <span className="text-2xl font-black text-white block">{user.stats.totalBookings}</span>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Upcoming Shows</span>
                <span className="text-2xl font-black text-emerald-400 block">{user.stats.upcomingBookings}</span>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Completed Shows</span>
                <span className="text-2xl font-black text-blue-400 block">{user.stats.completedBookings}</span>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Total Money Spent</span>
                <span className="text-2xl font-black text-amber-400 block">₹{user.stats.totalSpent}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between text-xs">
              <span className="text-zinc-400">Most Watched Genre</span>
              <span className="font-bold text-white bg-zinc-900 px-3 py-1 rounded-xl border border-zinc-800">
                {user.stats.favoriteGenre}
              </span>
            </div>
          </div>
        )}

        {/* Tab 4: Account Information */}
        {activeTab === 'account' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">Account Information</h2>
                <p className="text-xs text-zinc-400">Technical account details and Spring Boot Auth Service state</p>
              </div>
            </div>

            <div className="divide-y divide-zinc-800/80 text-xs text-zinc-300">
              <div className="py-3 flex justify-between">
                <span className="text-zinc-500">User Account ID</span>
                <span className="font-mono font-bold text-white">{user.id}</span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-zinc-500">VIP Membership Tier</span>
                <span className="font-bold text-amber-400">{user.memberTier}</span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-zinc-500">Email Verification</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-zinc-500">Auth Token Protocol</span>
                <span className="font-mono text-zinc-400">JWT Bearer Token (Spring Auth)</span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-zinc-500">Account Joined Date</span>
                <span className="text-white">{user.joinedDate}</span>
              </div>
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
};
