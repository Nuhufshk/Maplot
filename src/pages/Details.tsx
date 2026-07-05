import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MapContainer, TileLayer, Polygon } from 'react-leaflet';
import { 
  ArrowLeft, 
  MapPin, 
  User as UserIcon, 
  Scale, 
  Download, 
  FileCheck, 
  Clock, 
  AlertTriangle, 
  Layers, 
  ShieldAlert,
  ShieldCheck,
  Phone,
  Mail,
  Map as MapIcon
} from 'lucide-react';
import { apiService } from '../services/api';
import { Loader } from '../components/Loader';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';
import { useNotification } from '../context/NotificationContext';

const disputeSchema = z.object({
  complainantName: z.string().min(3, 'Complainant name must be at least 3 characters'),
  complainantPhone: z.string().min(10, 'Please enter a valid phone number'),
  description: z.string().min(10, 'Please enter a detailed description of the dispute')
});

type DisputeFormValues = z.infer<typeof disputeSchema>;

export const Details: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const { showToast } = useNotification();
  const [isDisputeModalOpen, setIsDisputeModalOpen] = useState(false);

  // Zod form resolver for filing dispute
  const {
    register: registerField,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<DisputeFormValues>({
    resolver: zodResolver(disputeSchema)
  });

  // Fetch Parcel Details
  const { data: parcel, isLoading: loadingParcel } = useQuery({
    queryKey: ['parcel', id],
    queryFn: () => apiService.getParcelById(id || ''),
    enabled: !!id
  });

  // Fetch Owner Details
  const { data: owner, isLoading: loadingOwner } = useQuery({
    queryKey: ['owner', parcel?.ownerId],
    queryFn: () => apiService.getOwnerById(parcel?.ownerId || ''),
    enabled: !!parcel?.ownerId
  });

  // Fetch Transactions for this parcel
  const { data: transactions, isLoading: loadingTransactions } = useQuery({
    queryKey: ['transactions', id],
    queryFn: () => apiService.getTransactions(id || ''),
    enabled: !!id
  });

  // Fetch Survey plan for this parcel
  const { data: survey, isLoading: loadingSurvey } = useQuery({
    queryKey: ['survey', id],
    queryFn: () => apiService.getSurveyPlanByParcelId(id || ''),
    enabled: !!id
  });

  // Fetch Disputes for this parcel
  const { data: disputes, isLoading: loadingDisputes } = useQuery({
    queryKey: ['disputes'],
    queryFn: () => apiService.getDisputes()
  });

  // Mutation to create dispute
  const disputeMutation = useMutation({
    mutationFn: (data: DisputeFormValues) => 
      apiService.createDispute({
        parcelId: id || '',
        complainantName: data.complainantName,
        complainantPhone: data.complainantPhone,
        description: data.description
      }),
    onSuccess: (newDispute) => {
      queryClient.invalidateQueries({ queryKey: ['parcel', id] });
      queryClient.invalidateQueries({ queryKey: ['disputes'] });
      showToast('success', 'Dispute Registered', `Dispute case ${newDispute.id} reported successfully.`);
      setIsDisputeModalOpen(false);
      reset();
    },
    onError: () => {
      showToast('error', 'Submission Failed', 'An error occurred while reporting the dispute.');
    }
  });

  const handleReportDispute = (data: DisputeFormValues) => {
    disputeMutation.mutate(data);
  };

  const handleDownloadPlan = () => {
    showToast('success', 'Download Started', 'Survey Plan PDF download initiated successfully.', 3000);
  };

  const handleDownloadDeed = () => {
    showToast('success', 'Download Started', 'Official Title Deed PDF download initiated successfully.', 3000);
  };

  const isLoading = loadingParcel || loadingOwner || loadingTransactions || loadingSurvey || loadingDisputes;

  if (isLoading) {
    return <Loader message="Fetching registry card details..." />;
  }

  if (!parcel) {
    return (
      <div className="bg-white border border-slate-200 p-12 text-center rounded-2xl max-w-lg mx-auto">
        <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-800">Parcel Registry ID Not Found</h3>
        <p className="text-sm text-slate-500 mt-2">The parcel identifier '{id}' could not be matched against any registry index.</p>
        <Link to="/search" className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-emerald-600">
          <ArrowLeft className="h-4 w-4" /> Back to Registry Search
        </Link>
      </div>
    );
  }

  // Filter disputes specific to this parcel
  const parcelDisputes = disputes?.filter(d => d.parcelId.toLowerCase() === id?.toLowerCase()) || [];

  return (
    <div className="space-y-8 text-left">
      {/* Header breadcrumb row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <Link
          to="/search"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
          Back to Search Registry
        </Link>
        <div className="flex gap-3">
          <Link
            to={`/verify?parcelId=${parcel.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-600/10"
          >
            <ShieldCheck className="h-4 w-4" />
            Verify Owner Identity
          </Link>
          <button
            onClick={() => setIsDisputeModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md shadow-rose-600/10"
          >
            <ShieldAlert className="h-4 w-4" />
            Report Issue
          </button>
        </div>
      </div>

      {/* Main Info Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 blocks wide): Parcel, Survey & Timelines */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 1. General Parcel Information */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-5">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">General Record Details</span>
                <h3 className="text-lg font-bold text-slate-800 mt-1">Parcel Registry #{parcel.id}</h3>
              </div>
              <StatusBadge status={parcel.status} size="md" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-sm">
              <div className="space-y-1">
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide">Registry Location</span>
                <span className="font-semibold text-slate-800 flex items-start gap-1">
                  <MapPin className="h-4 w-4 text-slate-400 flex-shrink-0 mt-0.5" />
                  {parcel.location}
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide">Zoning Land Use</span>
                <span className="font-semibold text-slate-850 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-slate-400" />
                  {parcel.landUse} ({parcel.zoningCode})
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide">Boundary Land Size</span>
                <span className="font-bold text-slate-850">
                  {parcel.sizeHectares} Hectares (~{Number((parcel.sizeHectares * 2.471).toFixed(1))} Acres)
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide">Government Valuation</span>
                <span className="font-extrabold text-slate-800">
                  {new Intl.NumberFormat('en-GH', {
                    style: 'currency',
                    currency: 'GHS',
                    maximumFractionDigits: 0
                  }).format(parcel.valuationAmount)}
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide">Title Deed Certificate</span>
                <span className="font-bold text-slate-500 font-mono">{parcel.titleDeedNumber}</span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide">Last Registry Update</span>
                <span className="font-semibold text-slate-650">{parcel.lastUpdated}</span>
              </div>
            </div>
          </div>

          {/* 2. Boundary GIS Polygon Map */}
          <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2.5">
              <MapIcon className="h-5 w-5 text-slate-500" />
              <h3 className="text-sm font-bold text-slate-800">Boundary Survey Map (GIS View)</h3>
            </div>
            <div className="h-80 w-full relative">
              <MapContainer 
                center={parcel.center} 
                zoom={16} 
                scrollWheelZoom={false}
                className="h-full w-full"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Polygon
                  positions={parcel.coordinates}
                  pathOptions={{
                    color: 
                      parcel.status === 'Verified' ? '#10b981' :
                      parcel.status === 'Pending' ? '#f59e0b' :
                      parcel.status === 'Disputed' ? '#f43f5e' :
                      parcel.status === 'Sold' ? '#64748b' : '#3b82f6',
                    fillColor:
                      parcel.status === 'Verified' ? '#10b981' :
                      parcel.status === 'Pending' ? '#f59e0b' :
                      parcel.status === 'Disputed' ? '#f43f5e' :
                      parcel.status === 'Sold' ? '#64748b' : '#3b82f6',
                    fillOpacity: 0.35,
                    weight: 3
                  }}
                />
              </MapContainer>
            </div>
          </div>

          {/* 3. Survey & Surveyor Records */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-4">
              <Scale className="h-5 w-5 text-slate-500" />
              <h3 className="text-sm font-bold text-slate-800">Licensed Survey Plan Records</h3>
            </div>
            {survey ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Plan Number</span>
                  <span className="font-bold text-slate-800 font-mono">{survey.planNumber}</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Chartered Surveyor</span>
                  <span className="font-semibold text-slate-700">{survey.surveyorName}</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Inspection Date</span>
                  <span className="font-semibold text-slate-600">{survey.surveyDate}</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">No licensed survey record attached to this parcel.</p>
            )}
          </div>

          {/* 4. Disputes Tracker (Display conditionally) */}
          {parcelDisputes.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <div className="flex items-center gap-2.5 border-b border-red-200 pb-4 mb-4 text-red-800">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <h3 className="text-sm font-bold">Outstanding Property Dispute Records</h3>
              </div>
              <div className="space-y-4 text-sm">
                {parcelDisputes.map((disp) => (
                  <div key={disp.id} className="p-4 bg-white border border-red-100 rounded-xl space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-red-700">Case ID: {disp.id}</span>
                      <span className="px-2 py-0.5 rounded-full font-bold bg-red-50 text-red-650 uppercase text-[9px]">
                        {disp.status}
                      </span>
                    </div>
                    <p className="font-medium text-slate-800">{disp.description}</p>
                    <div className="text-[10px] text-slate-400 flex flex-wrap gap-4 pt-1">
                      <span>Complainant: <strong>{disp.complainantName}</strong></span>
                      <span>Filed Date: <strong>{disp.dateFiled}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Ownership and Document Audits */}
        <div className="space-y-8">
          
          {/* 1. Registered Owner Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-5">Registered Legal Owner</h3>
            
            {owner && parcel.status !== 'Available' ? (
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <img 
                    src={owner.photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'} 
                    alt={owner.fullName}
                    className="w-14 h-14 rounded-full border border-slate-100 object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-slate-800 leading-snug">{owner.fullName}</h4>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold rounded-full border border-emerald-100">
                      Primary Holder
                    </span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 space-y-3.5 text-xs text-slate-500">
                  <div className="space-y-0.5">
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wide">Ghana Card PIN</span>
                    <span className="font-bold text-slate-700 font-mono">
                      {owner.nationalId.substring(0, 8)}••••
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span>{owner.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{owner.email}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-slate-400 flex-shrink-0 mt-0.5" />
                    <span>{owner.address}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-full inline-block mb-3">
                  <UserIcon className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-bold text-slate-800">State / Public Property</h4>
                <p className="text-xs text-slate-400 mt-1">This parcel is registered under public administration.</p>
              </div>
            )}
          </div>

          {/* 2. Document Previews */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Registry Deeds & Documents</h3>
            
            <div className="space-y-3">
              {/* Title Deed Doc */}
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <FileCheck className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-700">Official Title Deed</span>
                    <span className="text-[10px] text-slate-400 font-mono">PDF • 1.4 MB</span>
                  </div>
                </div>
                <button 
                  onClick={handleDownloadDeed}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-650 hover:bg-white transition-colors"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>

              {/* Survey Plan Doc */}
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <MapIcon className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-700">Survey Beacon Plan</span>
                    <span className="text-[10px] text-slate-400 font-mono">PDF • 3.2 MB</span>
                  </div>
                </div>
                <button 
                  onClick={handleDownloadPlan}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-655 hover:bg-white transition-colors"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 3. Ownership History Timeline */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-5">
              <Clock className="h-5 w-5 text-slate-500" />
              <h3 className="text-sm font-bold text-slate-800">Registry History Deed Log</h3>
            </div>
            
            {transactions && transactions.length > 0 ? (
              <div className="relative border-l border-slate-100 pl-4 space-y-6 text-xs text-left">
                {transactions.map((tx) => (
                  <div key={tx.id} className="relative">
                    {/* Circle marker */}
                    <span className={`absolute -left-[21.5px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${
                      tx.status === 'Completed' ? 'bg-emerald-500' :
                      tx.status === 'Pending' ? 'bg-amber-500' : 'bg-slate-400'
                    }`} />
                    
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-850">
                          {tx.status === 'Completed' ? 'Title Transfer Deeds' : `Transfer ${tx.status}`}
                        </span>
                        <span className="text-[9px] text-slate-400 font-medium">{tx.date}</span>
                      </div>
                      
                      <p className="text-slate-500 leading-snug">
                        {tx.status === 'Cancelled' ? (
                          <>Sale agreement from <strong>{tx.sellerName}</strong> to <strong>{tx.buyerName}</strong> was cancelled.</>
                        ) : (
                          <>Title deed transferred from <strong>{tx.sellerName}</strong> to <strong>{tx.buyerName}</strong>.</>
                        )}
                      </p>
                      
                      <div className="flex justify-between items-center pt-1">
                        <span className="font-mono text-[9px] text-slate-400">{tx.id}</span>
                        <span className="font-bold text-slate-700">
                          {new Intl.NumberFormat('en-GH', {
                            style: 'currency',
                            currency: 'GHS',
                            maximumFractionDigits: 0
                          }).format(tx.amount)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center py-4">No historical deed transactions registered.</p>
            )}
          </div>
        </div>
      </div>

      {/* 4. Report Issue Modal */}
      <Modal
        isOpen={isDisputeModalOpen}
        onClose={() => setIsDisputeModalOpen(false)}
        title={`File Dispute Case for Parcel #${parcel.id}`}
      >
        <form onSubmit={handleSubmit(handleReportDispute)} className="space-y-4 text-left">
          {/* Complainant Name */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Complainant Full Name
            </label>
            <input
              type="text"
              {...registerField('complainantName')}
              className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.complainantName ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="e.g. Kofi Mensah"
            />
            {errors.complainantName && (
              <p className="mt-1 text-xs text-red-500 font-semibold">{errors.complainantName.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Phone Number Contact
            </label>
            <input
              type="text"
              {...registerField('complainantPhone')}
              className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.complainantPhone ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="e.g. +233 24 123 4567"
            />
            {errors.complainantPhone && (
              <p className="mt-1 text-xs text-red-500 font-semibold">{errors.complainantPhone.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Detailed Statement of Claim
            </label>
            <textarea
              rows={4}
              {...registerField('description')}
              className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.description ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="Provide a detailed explanation of double registration, beacon shift, or property encroachment claim..."
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-500 font-semibold">{errors.description.message}</p>
            )}
          </div>

          <div className="flex gap-3 pt-3">
            <button
              type="button"
              onClick={() => setIsDisputeModalOpen(false)}
              className="flex-1 py-3 border border-slate-200 rounded-xl text-sm font-semibold text-slate-605 hover:bg-slate-50 active:scale-95 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={disputeMutation.isPending}
              className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-bold shadow-md shadow-rose-600/10 active:scale-95 transition-all disabled:opacity-50"
            >
              {disputeMutation.isPending ? 'Submitting dispute details...' : 'Submit Claim'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Details;
