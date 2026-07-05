import React, { useState } from 'react';
import { NavLink, useNavigate, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  Search,
  ShieldCheck,
  AlertTriangle,
  User as UserIcon,
  LogOut,
  Menu,
  X,
  Bell,
  Landmark
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

export const DashboardLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const navigationItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Interactive Map', path: '/map', icon: Map },
    { name: 'Search Registry', path: '/search', icon: Search },
    { name: 'Ownership Verification', path: '/verify', icon: ShieldCheck },
    { name: 'Disputes Center', path: '/disputes', icon: AlertTriangle },
    { name: 'My Profile', path: '/profile', icon: UserIcon }
  ];

  const handleLogout = () => {
    logout();
    showToast('info', 'Logged Out', 'You have been successfully logged out.');
    navigate('/');
  };

  // Helper to map route paths to page titles
  const getPageTitle = () => {
    const item = navigationItems.find(nav => location.pathname.startsWith(nav.path));
    if (item) return item.name;
    if (location.pathname.startsWith('/parcel/')) return 'Parcel Details';
    return 'MapLot Hub';
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
        <div className="p-2 bg-emerald-500 rounded-xl text-slate-900 shadow-lg shadow-emerald-500/10">
          <Landmark className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-white leading-none">MapLot</h1>
          <span className="text-[10px] text-slate-400 font-medium">Land Verification and Registry</span>
        </div>
      </div>

      {/* User Quick Info */}
      {user && (
        <div className="px-6 py-5 border-b border-slate-800 bg-slate-950/40 flex items-center gap-3">
          <img
            src={user.photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
            alt={user.fullName}
            className="w-10 h-10 rounded-full border border-slate-700 object-cover"
          />
          <div className="overflow-hidden">
            <h4 className="text-xs font-semibold text-white truncate leading-tight">{user.fullName}</h4>
            <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {user.role}
            </span>
          </div>
        </div>
      )}

      {/* Nav Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10 font-semibold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`
              }
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Log Out */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-950/25 transition-all"
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          <span>Logout Session</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar (Permanent) */}
      <aside className="hidden md:flex md:w-64 flex-col fixed inset-y-0 left-0 z-30 shadow-xl">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          {/* Menu Panel */}
          <div className="relative w-64 max-w-xs flex-col flex bg-slate-900 animate-slide-in-left shadow-2xl">
            <button
              onClick={() => setIsMobileSidebarOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:pl-64 min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 sticky top-0 z-20 shadow-sm shadow-slate-100/50">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-50"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-800">{getPageTitle()}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Alert Bell */}
            <button
              onClick={() => showToast('info', 'Notifications', 'You have no unread notifications.', 2000)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 relative transition-colors"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full border border-white" />
            </button>

            {/* Quick Access Profile info */}
            {user && (
              <div className="flex items-center gap-3 border-l border-slate-100 pl-4">
                <img
                  src={user.photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
                  alt={user.fullName}
                  className="w-8 h-8 rounded-full border border-slate-100 object-cover"
                />
                <div className="hidden sm:block text-left">
                  <span className="block text-xs font-semibold text-slate-700 leading-none">{user.fullName.split(' ')[0]}</span>
                  <span className="text-[10px] text-slate-400 font-medium">{user.role}</span>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Page Container */}
        <main className="flex-grow p-6 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* slide-in keyframes for mobile menu */}
      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};
export default DashboardLayout;
