import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Polygon } from 'react-leaflet';
import { MapPin, Grid, Calendar, Layers, ArrowRight, X } from 'lucide-react';
import { apiService } from '../services/api';
import { Loader } from '../components/Loader';
import { MapLegend } from '../components/MapLegend';
import { StatusBadge } from '../components/StatusBadge';
import type { Parcel } from '../types';

export const Map: React.FC = () => {
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null);

  // Fetch all parcels
  const { data: parcels, isLoading } = useQuery({
    queryKey: ['parcels-map'],
    queryFn: () => apiService.getParcels()
  });

  if (isLoading) {
    return <Loader message="Initializing GIS Mapping Engine..." />;
  }

  // Accra, Ghana center
  const centerLat = 5.6037;
  const centerLng = -0.1870;

  // Colors mapping for polygons
  const getParcelStyle = (status: Parcel['status']) => {
    switch (status) {
      case 'Verified':
        return { color: '#10b981', fillColor: '#10b981', fillOpacity: 0.35, weight: 2 };
      case 'Pending':
        return { color: '#f59e0b', fillColor: '#f59e0b', fillOpacity: 0.35, weight: 2 };
      case 'Disputed':
        return { color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.45, weight: 3 };
      case 'Sold':
        return { color: '#64748b', fillColor: '#64748b', fillOpacity: 0.35, weight: 2 };
      case 'Available':
        return { color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.35, weight: 2 };
      default:
        return { color: '#94a3b8', fillColor: '#94a3b8', fillOpacity: 0.25, weight: 2 };
    }
  };

  return (
    <div className="h-[calc(100vh-10rem)] w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm relative flex">
      {/* 1. Leaflet Interactive GIS Map Container */}
      <div className="flex-1 h-full z-10">
        <MapContainer
          center={[centerLat, centerLng]}
          zoom={14}
          scrollWheelZoom={true}
          zoomControl={true}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {parcels?.map((parcel) => (
            <Polygon
              key={parcel.id}
              positions={parcel.coordinates}
              pathOptions={getParcelStyle(parcel.status)}
              eventHandlers={{
                click: () => {
                  setSelectedParcel(parcel);
                }
              }}
            />
          ))}
        </MapContainer>
      </div>

      {/* 2. Floating MapLegend Overlay */}
      <div className="absolute bottom-5 left-5 z-20 pointer-events-none hidden md:block">
        <MapLegend />
      </div>

      {/* 3. Floating Detail Panel when polygon clicked */}
      {selectedParcel && (
        <div className="absolute top-5 right-5 z-20 w-80 bg-white border border-slate-200 shadow-2xl rounded-2xl overflow-hidden animate-slide-in-right">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="text-left">
              <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Selected Polygon</span>
              <h3 className="text-sm font-bold text-slate-800">Plot ID: {selectedParcel.id}</h3>
            </div>
            <button
              onClick={() => setSelectedParcel(null)}
              className="p-1 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="p-5 space-y-4 text-xs text-left">
            {/* Status Badge */}
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Status</span>
              <StatusBadge status={selectedParcel.status} />
            </div>

            {/* Owner name */}
            <div className="space-y-1">
              <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Registered Name</span>
              <p className="font-bold text-slate-800 leading-snug">{selectedParcel.ownerName}</p>
            </div>

            {/* Size & Location */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Plot Size</span>
                <span className="font-semibold text-slate-700 flex items-center gap-1">
                  <Grid className="h-3.5 w-3.5 text-slate-400" />
                  {selectedParcel.sizeHectares} Ha
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Zoning Code</span>
                <span className="font-semibold text-slate-700 flex items-center gap-1">
                  <Layers className="h-3.5 w-3.5 text-slate-400" />
                  {selectedParcel.zoningCode}
                </span>
              </div>
            </div>

            {/* Location Address */}
            <div className="space-y-1">
              <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Registry Location</span>
              <p className="font-medium text-slate-650 flex items-start gap-1 leading-snug">
                <MapPin className="h-3.5 w-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                {selectedParcel.location}
              </p>
            </div>

            {/* Last audit date */}
            <div className="space-y-1">
              <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px]">Last Audit Log</span>
              <p className="font-medium text-slate-600 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                {selectedParcel.lastUpdated}
              </p>
            </div>

            {/* Audit Val */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-wide">Registry Valuation</span>
                <span className="font-extrabold text-slate-800">
                  {new Intl.NumberFormat('en-GH', {
                    style: 'currency',
                    currency: 'GHS',
                    maximumFractionDigits: 0
                  }).format(selectedParcel.valuationAmount)}
                </span>
              </div>
              <Link
                to={`/parcel/${selectedParcel.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[10px] font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition-all shadow-md shadow-emerald-500/10"
              >
                Inspect Plot
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slide in animation class */}
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};
export default Map;
