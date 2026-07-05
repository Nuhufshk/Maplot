import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Landmark, ArrowRight, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const PublicLayout: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="p-2 bg-emerald-600 rounded-xl text-white shadow-md shadow-emerald-500/10">
              <Landmark className="h-6 w-6" />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-bold text-slate-800 tracking-tight leading-none">MapLot</h1>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Land Ownership Registry</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#about" className="hover:text-emerald-600 transition-colors">About</a>
            <a href="#benefits" className="hover:text-emerald-600 transition-colors">Benefits</a>
            <a href="#features" className="hover:text-emerald-600 transition-colors">Features</a>
          </nav>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all hover:scale-[1.02] shadow-md shadow-emerald-600/15"
              >
                Go to Portal
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2.5 text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all hover:scale-[1.02] shadow-md shadow-emerald-600/15"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Pages */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-850 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <Landmark className="h-6 w-6 text-emerald-500" />
              <span className="font-bold text-lg tracking-tight">MapLot</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              MapLot is a modern land ownership verification and mapping platform designed to secure land titles and reduce transaction disputes.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">Legal & Resource</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">National Land Act</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Public Registry Policy</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Boundary Survey Guidelines</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Citizen Rights Charter</a></li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">System Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/verify" className="hover:text-emerald-500 transition-colors">Verify Land Owner</Link></li>
              <li><Link to="/map" className="hover:text-emerald-500 transition-colors">Interactive GIS Map</Link></li>
              <li><Link to="/search" className="hover:text-emerald-500 transition-colors">Search Parcels</Link></li>
              <li><Link to="/disputes" className="hover:text-emerald-500 transition-colors">Dispute Resolution</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">Support & Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-emerald-500" />
                <span>+233 30 212 3456 (Registry Line)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-emerald-500" />
                <span>support@maplot.gov.gh</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-emerald-500 mt-0.5" />
                <span>Lands Commission Headquarters, Cantonments, Accra, Ghana</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 text-center text-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Lands Commission of Ghana. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span className="flex items-center gap-1 text-emerald-500">
              <ShieldCheck className="h-3.5 w-3.5" /> Secure SSL Connection
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default PublicLayout;
