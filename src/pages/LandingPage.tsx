import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Map, 
  AlertTriangle, 
  History, 
  FileCheck, 
  ArrowRight,
  TrendingUp,
  UserCheck,
  MapPin
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative bg-white pt-20 pb-28 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
              <ShieldCheck className="h-4 w-4" /> Official Land Verification Network
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Verify Land Ownership <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                Prevent Title Frauds
              </span>
            </h1>
            <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-lg">
              Check parcel boundary coordinates, trace ownership history timelines, and identify disputed claims on our official GIS interactive map.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                to="/verify"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-emerald-600/20"
              >
                Verify Parcel Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/map"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                View Boundary Map
                <Map className="h-4 w-4" />
              </Link>
            </div>
          </div>
          
          {/* Hero Visual Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-square rounded-3xl bg-slate-100 overflow-hidden shadow-2xl border border-slate-200/50">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-500/10 via-slate-100 to-slate-200" />
              
              {/* Floating interface elements for WOW effect */}
              <div className="absolute top-8 left-8 right-8 glassmorphism p-5 rounded-2xl shadow-xl border border-slate-100/60 z-10 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Registry Check</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">Verified</span>
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-slate-800">Plot 49A, East Legon</h4>
                  <p className="text-[10px] text-slate-500">Parcel ID: PL-1024 • Size: 2.45 Hectares</p>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-[85%]" />
                </div>
              </div>

              {/* Vector grid representational map */}
              <div 
                className="absolute inset-0 opacity-[0.2]" 
                style={{
                  backgroundImage: `radial-gradient(circle, #059669 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                  transform: 'skewY(-6deg) scale(1.2)'
                }}
              />
              
              {/* Fake Polygon boundary display */}
              <svg className="absolute bottom-10 right-10 w-72 h-72 text-emerald-500/20 fill-emerald-500/10 drop-shadow-md overflow-visible" viewBox="0 0 100 100">
                <polygon points="10,80 80,90 90,20 30,10" className="stroke-emerald-500 stroke-2" />
                <circle cx="10" cy="80" r="3" fill="#059669" className="animate-ping" />
                <circle cx="10" cy="80" r="2" fill="#059669" />
                <circle cx="80" cy="90" r="2" fill="#059669" />
                <circle cx="90" cy="20" r="2" fill="#059669" />
                <circle cx="30" cy="10" r="2" fill="#059669" />
              </svg>

              <div className="absolute bottom-6 left-6 glassmorphism px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-lg border border-slate-100/60">
                <MapPin className="h-5 w-5 text-emerald-600" />
                <div className="text-left">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase">Interactive GIS</span>
                  <span className="text-xs font-bold text-slate-800">50+ Active Polygons</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Dashboard Counters */}
      <section className="relative -mt-10 max-w-5xl mx-auto px-6 z-20">
        <div className="bg-emerald-600 text-white rounded-3xl p-8 shadow-xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1 border-r border-emerald-500/50 last:border-none">
            <h3 className="text-3xl font-extrabold font-serif">14,250+</h3>
            <p className="text-xs text-emerald-100 font-medium uppercase tracking-wider">Total Parcels Registered</p>
          </div>
          <div className="space-y-1 md:border-r border-emerald-500/50 last:border-none">
            <h3 className="text-3xl font-extrabold font-serif">9,480+</h3>
            <p className="text-xs text-emerald-100 font-medium uppercase tracking-wider">Registered Land Owners</p>
          </div>
          <div className="space-y-1 border-r border-emerald-500/50 last:border-none">
            <h3 className="text-3xl font-extrabold font-serif">142</h3>
            <p className="text-xs text-emerald-100 font-medium uppercase tracking-wider">Active Disputes Flags</p>
          </div>
          <div className="space-y-1 last:border-none">
            <h3 className="text-3xl font-extrabold font-serif">99.8%</h3>
            <p className="text-xs text-emerald-100 font-medium uppercase tracking-wider">Verifiable Accuracy</p>
          </div>
        </div>
      </section>

      {/* 3. Benefits Section */}
      <section id="benefits" className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="max-w-xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Why Use MapLot</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Protecting Real Estate Transactions
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            MapLot delivers transparent, public and secure land information services designed to eliminate land grabbing, double sales, and boundary disputes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white border border-slate-200/80 p-8 rounded-2xl shadow-sm text-left hover:shadow-md transition-shadow">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 inline-block mb-5">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">Verify Land Ownership</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Verify title deeds and legal owners instantly by querying names, parcel IDs, and Ghana Card PINs against the registry records.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-slate-200/80 p-8 rounded-2xl shadow-sm text-left hover:shadow-md transition-shadow">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 inline-block mb-5">
              <Map className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">View Parcel Boundaries</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Visualize precise property boundaries and coordinates on our full-screen interactive GIS map, color-coded based on verification status.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-slate-200/80 p-8 rounded-2xl shadow-sm text-left hover:shadow-md transition-shadow">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 inline-block mb-5">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">Detect Disputed Lands</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Identify land coordinates with outstanding legal conflicts or overlapping claim applications before executing purchasing deeds or title transfers.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Features Section */}
      <section id="features" className="bg-slate-100 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image/Mockup Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60">
                <FileCheck className="h-8 w-8 text-emerald-600 mb-4" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">Deed Auditing</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Verifies title chains & historical deeds securely.</p>
              </div>
              <div className="bg-emerald-600 text-white p-5 rounded-2xl shadow-sm">
                <TrendingUp className="h-8 w-8 text-white mb-4 animate-bounce" />
                <h4 className="font-bold text-sm mb-1">Real-time Stats</h4>
                <p className="text-emerald-100 text-xs leading-relaxed">Tracks daily registrations, disputes and audits.</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-sm">
                <History className="h-8 w-8 text-emerald-400 mb-4" />
                <h4 className="font-bold text-sm mb-1">Ownership Timelines</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Detailed chronological records of transfers.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60">
                <UserCheck className="h-8 w-8 text-emerald-600 mb-4" />
                <h4 className="font-bold text-slate-800 text-sm mb-1">NID Validation</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Direct validation with national database.</p>
              </div>
            </div>
          </div>

          {/* Features Description */}
          <div className="space-y-6 text-left">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Portal Features</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Advanced Tools for Buyers, Sellers, & Surveyors
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Our system is designed to provide maximum transparency for all stakeholders. Whether you are an individual buyer conducting due diligence or an official surveyor filing coordinates, MapLot has features built for your needs.
            </p>
            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3 text-slate-600 text-sm">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">✓</span>
                <span>Search by owner name, Location coordinates, or specific Parcel Registry IDs.</span>
              </div>
              <div className="flex items-start gap-3 text-slate-600 text-sm">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">✓</span>
                <span>Comprehensive timeline tracking transaction dates, sale amounts, and deeds.</span>
              </div>
              <div className="flex items-start gap-3 text-slate-600 text-sm">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">✓</span>
                <span>Dispute tracking dashboard showing resolution stages of contested parcels.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Call to Action */}
      <section className="bg-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-6 bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-3xl p-12 md:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-600/20 via-transparent to-transparent pointer-events-none" />
          
          <div className="relative z-10 max-w-xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Ready to verify a land parcel?
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              Create a free citizen account today to access full ownership verification reports, transaction logs, and interactive parcel detail cards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Link
                to="/register"
                className="px-6 py-3.5 rounded-xl text-sm font-bold text-emerald-950 bg-white hover:bg-emerald-50 active:scale-95 transition-all shadow-md"
              >
                Register Citizen Account
              </Link>
              <Link
                to="/login"
                className="px-6 py-3.5 rounded-xl text-sm font-bold text-white border border-emerald-500/60 hover:bg-white/10 active:scale-95 transition-all"
              >
                Access Portal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default LandingPage;
