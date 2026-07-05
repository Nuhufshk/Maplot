import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, Filter, MapPin, Grid, Layers, ArrowRight, XCircle } from 'lucide-react';
import { apiService } from '../services/api';
import { Loader } from '../components/Loader';
import { StatusBadge } from '../components/StatusBadge';
import type { ParcelStatus } from '../types';

export const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // TanStack Query for searching parcels
  const { data: parcels, isLoading, error } = useQuery({
    queryKey: ['parcels-search', searchQuery, selectedStatus],
    queryFn: () => apiService.searchParcels(searchQuery, selectedStatus)
  });

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedStatus('All');
  };

  const statuses: (ParcelStatus | 'All')[] = ['All', 'Verified', 'Pending', 'Disputed', 'Sold', 'Available'];

  return (
    <div className="space-y-6 text-left">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-800">Registry Search Engine</h2>
        <p className="text-sm text-slate-500 mt-1">Audit, inspect, and verify parcel details across the national territory.</p>
      </div>

      {/* Filter and Search Bar Container */}
      <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4">
        {/* Keyword Search */}
        <div className="flex-grow relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <SearchIcon className="h-5 w-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all"
            placeholder="Search by Parcel ID, Owner Name, or Location..."
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Filter className="h-4 w-4" /> Status
          </span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="block min-w-[160px] px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all cursor-pointer"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === 'All' ? 'All Statuses' : status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Results Display */}
      {isLoading ? (
        <Loader message="Searching registry indexes..." />
      ) : error ? (
        <div className="bg-red-50 text-red-700 p-6 rounded-2xl border border-red-200 flex flex-col items-center justify-center text-center">
          <XCircle className="h-12 w-12 text-red-500 mb-3" />
          <h4 className="font-bold">Error Querying Registry</h4>
          <p className="text-xs mt-1 text-red-500">Failed to query parcel datasets. Please reload or check your connections.</p>
        </div>
      ) : !parcels || parcels.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto">
          <div className="p-4 bg-slate-50 rounded-full text-slate-400 mb-4">
            <SearchIcon className="h-10 w-10" />
          </div>
          <h3 className="text-base font-bold text-slate-700">No Parcel Records Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mt-2 leading-relaxed">
            We couldn't find any land registry entries matching your search keywords or selected status parameters.
          </p>
          <button
            onClick={handleClearFilters}
            className="mt-6 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-600/10"
          >
            Reset Search Filters
          </button>
        </div>
      ) : (
        /* Results Grid */
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Found {parcels.length} Parcel Records</span>
            <span>Registry Grid</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parcels.map((parcel) => (
              <div 
                key={parcel.id} 
                className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-slate-350 transition-all flex flex-col justify-between"
              >
                {/* Header */}
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Plot {parcel.id}
                    </span>
                    <StatusBadge status={parcel.status} />
                  </div>
                  
                  {/* Title / Description */}
                  <h3 className="text-base font-bold text-slate-800 line-clamp-1">
                    {parcel.ownerName}
                  </h3>

                  <div className="mt-4 space-y-2 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{parcel.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Grid className="h-4 w-4 text-slate-400 flex-shrink-0" />
                      <span>{parcel.sizeHectares} Hectares (~{Number((parcel.sizeHectares * 2.471).toFixed(1))} Acres)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-slate-400 flex-shrink-0" />
                      <span>{parcel.landUse} Zoning ({parcel.zoningCode})</span>
                    </div>
                  </div>
                </div>

                {/* Footer Button link */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-left">
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wide">Registry Value</span>
                    <span className="text-xs font-extrabold text-slate-800">
                      {new Intl.NumberFormat('en-GH', {
                        style: 'currency',
                        currency: 'GHS',
                        maximumFractionDigits: 0
                      }).format(parcel.valuationAmount)}
                    </span>
                  </div>
                  
                  <Link
                    to={`/parcel/${parcel.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default Search;
