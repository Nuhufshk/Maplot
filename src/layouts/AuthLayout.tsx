import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Landmark, ShieldCheck } from 'lucide-react';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Column: Form Card */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24 bg-white z-10">
        <div className="mx-auto w-full max-w-sm lg:w-96 py-8">
          {/* Brand Logo */}
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="p-2.5 bg-emerald-600 rounded-xl text-white shadow-md shadow-emerald-600/10">
                <Landmark className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h1 className="text-lg font-bold text-slate-800 tracking-tight leading-none">MapLot</h1>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Land Ownership Verification</span>
              </div>
            </Link>
          </div>
          
          {/* Main Auth Form Container */}
          <Outlet />
        </div>
      </div>

      {/* Right Column: Branding Graphic Panel (Hidden on mobile) */}
      <div className="hidden lg:block relative flex-1 bg-slate-900 overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/80 via-slate-900 to-slate-900" />
        
        {/* Circular glow grid */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="absolute inset-0 flex flex-col justify-between p-16 z-20">
          <div className="flex items-center gap-2 text-white">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <span className="text-sm font-semibold tracking-wider uppercase text-emerald-400">Official Government Network</span>
          </div>

          <div className="max-w-md space-y-6">
            <h2 className="text-4xl font-extrabold text-white leading-tight font-serif tracking-tight">
              Securing Land Registry, One Parcel at a Time.
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Verify legal ownership, trace transaction deeds, identify disputes instantly, and ensure transaction security using our state-of-the-art Web GIS technology.
            </p>
          </div>

          <div className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Lands Commission of Ghana. Ministry of Lands and Natural Resources.
          </div>
        </div>

        {/* Decorative Grid Mesh */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{
            backgroundImage: `radial-gradient(circle, #fff 1.5px, transparent 1.5px)`,
            backgroundSize: '32px 32px'
          }}
        />
      </div>
    </div>
  );
};
export default AuthLayout;
