import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { User as UserIcon, Mail, Phone, Lock, Bell, Shield, ShieldCheck, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

// Profile form schemas
const profileSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number')
});

const passwordSchema = z.object({
  currentPassword: z.string().min(6, 'Current password must be at least 6 characters'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
  confirmNewPassword: z.string()
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: 'New passwords do not match',
  path: ['confirmNewPassword']
});

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useNotification();
  const [activeTab, setActiveTab] = useState<'info' | 'notifications' | 'security'>('info');
  const [isSavingInfo, setIsSavingInfo] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  // Notification toggles state
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySMS, setNotifySMS] = useState(false);
  const [notifySecurity, setNotifySecurity] = useState(true);

  // Zod forms binding
  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors }
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.fullName || '',
      email: user?.email || '',
      phone: user?.phone || ''
    }
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPassword,
    formState: { errors: passwordErrors }
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema)
  });

  const handleUpdateProfile = async (data: ProfileFormValues) => {
    setIsSavingInfo(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    updateProfile(data);
    setIsSavingInfo(false);
    showToast('success', 'Profile Updated', 'Your contact details have been successfully modified.');
  };

  const handleChangePassword = async (_data: PasswordFormValues) => {
    setIsSavingPassword(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSavingPassword(false);
    showToast('success', 'Password Modified', 'Your security password was successfully modified.');
    resetPassword();
  };

  const handleSaveNotifications = () => {
    showToast('success', 'Preferences Updated', 'Notification settings have been saved successfully.');
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-left">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-800">Account Configuration</h2>
        <p className="text-sm text-slate-500 mt-1">Configure profile metrics, email dispatch limits, and security protocols.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        {/* Navigation Sidebar Tabs */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm space-y-1">
          <button
            onClick={() => setActiveTab('info')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'info'
                ? 'bg-emerald-50 text-emerald-700 font-extrabold'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <UserIcon className="h-4.5 w-4.5" />
            General Information
          </button>
          
          <button
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'notifications'
                ? 'bg-emerald-50 text-emerald-700 font-extrabold'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <Bell className="h-4.5 w-4.5" />
            Notification Toggles
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'security'
                ? 'bg-emerald-50 text-emerald-700 font-extrabold'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <Shield className="h-4.5 w-4.5" />
            Security Settings
          </button>
        </div>

        {/* Tab Content Box */}
        <div className="md:col-span-3 bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm min-h-[350px]">
          
          {/* TAB 1: General Info */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Profile Details</h3>
              
              {/* Profile Avatar Card */}
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <img
                  src={user.photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
                  alt={user.fullName}
                  className="w-16 h-16 rounded-full object-cover border border-white shadow-sm"
                />
                <div className="text-left">
                  <h4 className="font-bold text-slate-800 leading-snug">{user.fullName}</h4>
                  <span className="text-[10px] text-slate-450 uppercase font-bold tracking-wider">
                    Role: {user.role} • Joined {user.joinedDate}
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmitProfile(handleUpdateProfile)} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-655 uppercase tracking-wider mb-2">
                    Display Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <UserIcon className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="text"
                      {...registerProfile('fullName')}
                      className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                        profileErrors.fullName ? 'border-red-300 ring-red-105' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {profileErrors.fullName && (
                    <p className="mt-1 text-xs text-red-500 font-semibold">{profileErrors.fullName.message}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold text-slate-655 uppercase tracking-wider mb-2">
                    Primary Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="email"
                      {...registerProfile('email')}
                      className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                        profileErrors.email ? 'border-red-300 ring-red-105' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {profileErrors.email && (
                    <p className="mt-1 text-xs text-red-500 font-semibold">{profileErrors.email.message}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-bold text-slate-655 uppercase tracking-wider mb-2">
                    Mobile Phone Contact
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Phone className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="text"
                      {...registerProfile('phone')}
                      className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                        profileErrors.phone ? 'border-red-300 ring-red-105' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {profileErrors.phone && (
                    <p className="mt-1 text-xs text-red-500 font-semibold">{profileErrors.phone.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSavingInfo}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-705 text-white rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-500/10 disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    {isSavingInfo ? 'Saving profile changes...' : 'Save Profile Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: Notifications */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Registry Alerts & Preferences</h3>
              
              <div className="space-y-4">
                {/* Email notify */}
                <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-slate-700">Email Dispatch Notifications</h4>
                    <p className="text-[11px] text-slate-400">Receive reports when title deeds or transactions are updated.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.checked)}
                    className="w-10 h-5 bg-slate-200 checked:bg-emerald-600 rounded-full cursor-pointer appearance-none relative before:content-[''] before:absolute before:w-5 before:h-5 before:bg-white before:rounded-full before:transition-all checked:before:translate-x-5 shadow-inner"
                  />
                </div>

                {/* SMS notify */}
                <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-slate-700">SMS Verification Alerts</h4>
                    <p className="text-[11px] text-slate-400">Receive real-time mobile SMS verification codes for security updates.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifySMS}
                    onChange={(e) => setNotifySMS(e.target.checked)}
                    className="w-10 h-5 bg-slate-200 checked:bg-emerald-600 rounded-full cursor-pointer appearance-none relative before:content-[''] before:absolute before:w-5 before:h-5 before:bg-white before:rounded-full before:transition-all checked:before:translate-x-5 shadow-inner"
                  />
                </div>

                {/* Security notify */}
                <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-slate-700">Registry Dispute Notifications</h4>
                    <p className="text-[11px] text-slate-400">Get notified immediately if a dispute claim is filed against any property you own.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifySecurity}
                    onChange={(e) => setNotifySecurity(e.target.checked)}
                    className="w-10 h-5 bg-slate-200 checked:bg-emerald-600 rounded-full cursor-pointer appearance-none relative before:content-[''] before:absolute before:w-5 before:h-5 before:bg-white before:rounded-full before:transition-all checked:before:translate-x-5 shadow-inner"
                  />
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleSaveNotifications}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-705 text-white rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-500/10"
                  >
                    <Save className="h-4 w-4" />
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Security / Change Password */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Security Credentials</h3>
              
              <form onSubmit={handleSubmitPassword(handleChangePassword)} className="space-y-4">
                {/* Current password */}
                <div>
                  <label className="block text-xs font-bold text-slate-655 uppercase tracking-wider mb-2">
                    Current Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="password"
                      {...registerPassword('currentPassword')}
                      className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-805 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                        passwordErrors.currentPassword ? 'border-red-300 ring-red-105' : 'border-slate-205'
                      }`}
                      placeholder="••••••••"
                    />
                  </div>
                  {passwordErrors.currentPassword && (
                    <p className="mt-1 text-xs text-red-500 font-semibold">{passwordErrors.currentPassword.message}</p>
                  )}
                </div>

                {/* New password */}
                <div>
                  <label className="block text-xs font-bold text-slate-655 uppercase tracking-wider mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="password"
                      {...registerPassword('newPassword')}
                      className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-805 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                        passwordErrors.newPassword ? 'border-red-300 ring-red-105' : 'border-slate-205'
                      }`}
                      placeholder="••••••••"
                    />
                  </div>
                  {passwordErrors.newPassword && (
                    <p className="mt-1 text-xs text-red-500 font-semibold">{passwordErrors.newPassword.message}</p>
                  )}
                </div>

                {/* Confirm new password */}
                <div>
                  <label className="block text-xs font-bold text-slate-655 uppercase tracking-wider mb-2">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="password"
                      {...registerPassword('confirmNewPassword')}
                      className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-850 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                        passwordErrors.confirmNewPassword ? 'border-red-300 ring-red-105' : 'border-slate-205'
                      }`}
                      placeholder="••••••••"
                    />
                  </div>
                  {passwordErrors.confirmNewPassword && (
                    <p className="mt-1 text-xs text-red-500 font-semibold">{passwordErrors.confirmNewPassword.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSavingPassword}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-705 text-white rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-500/10 disabled:opacity-50"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    {isSavingPassword ? 'Modifying credentials...' : 'Modify Credentials'}
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
export default Profile;
