import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { 
  Filter, 
  PlusCircle, 
  ArrowRight, 
  CheckCircle, 
  Phone,
  Calendar,
  XCircle
} from 'lucide-react';
import { apiService } from '../services/api';
import { Loader } from '../components/Loader';
import { Modal } from '../components/Modal';
import { useNotification } from '../context/NotificationContext';

const disputeSchema = z.object({
  parcelId: z.string().min(4, 'Please enter a valid Parcel ID (e.g. PL-1001)'),
  complainantName: z.string().min(3, 'Complainant name must be at least 3 characters'),
  complainantPhone: z.string().min(10, 'Please enter a valid phone contact'),
  description: z.string().min(10, 'Detailed claim statement is required (min 10 characters)')
});

type DisputeFormValues = z.infer<typeof disputeSchema>;

export const Disputes: React.FC = () => {
  const queryClient = useQueryClient();
  const { showToast } = useNotification();
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Zod form binding
  const {
    register: registerField,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<DisputeFormValues>({
    resolver: zodResolver(disputeSchema)
  });

  // Query to fetch disputes
  const { data: disputes, isLoading, error } = useQuery({
    queryKey: ['disputes-list', selectedStatus],
    queryFn: () => apiService.getDisputes(selectedStatus)
  });

  // Dispute creation mutation
  const disputeMutation = useMutation({
    mutationFn: (data: DisputeFormValues) => apiService.createDispute(data),
    onSuccess: (newDispute) => {
      queryClient.invalidateQueries({ queryKey: ['disputes-list'] });
      queryClient.invalidateQueries({ queryKey: ['parcels'] }); // Update statuses on other lists
      showToast('success', 'Dispute Registered', `Dispute ID ${newDispute.id} was created successfully.`);
      setIsModalOpen(false);
      reset();
    },
    onError: () => {
      showToast('error', 'Filing Failed', 'Failed to save dispute record.');
    }
  });

  const handleReportDispute = (data: DisputeFormValues) => {
    disputeMutation.mutate(data);
  };

  const getDisputeStatusClass = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Under Review':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Resolved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-205';
    }
  };

  const statuses = ['All', 'Open', 'Under Review', 'Resolved'];

  return (
    <div className="space-y-6 text-left">
      {/* Title Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800">Contested Claims Center</h2>
          <p className="text-sm text-slate-500 mt-1">Review active property disputes, legal injunctions, and arbitrator notes.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-600 hover:bg-rose-705 text-white rounded-xl text-sm font-bold shadow-md shadow-rose-600/10 active:scale-95 transition-all"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          File New Claim
        </button>
      </div>

      {/* Filter Options */}
      <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <Filter className="h-4.5 w-4.5 text-slate-400" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Filter Registry Cases</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedStatus === status
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {status === 'All' ? 'All Disputes' : `${status} Cases`}
            </button>
          ))}
        </div>
      </div>

      {/* Disputes Data table */}
      {isLoading ? (
        <Loader message="Fetching dispute register..." />
      ) : error ? (
        <div className="bg-red-50 text-red-700 p-6 rounded-2xl border border-red-200 text-center flex flex-col items-center">
          <XCircle className="h-10 w-10 text-red-500 mb-2" />
          <h4 className="font-bold">Error Accessing Registry</h4>
          <p className="text-xs mt-1">Failed to contact dispute query engines.</p>
        </div>
      ) : !disputes || disputes.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto">
          <div className="p-4 bg-emerald-50 rounded-full text-emerald-600 mb-4">
            <CheckCircle className="h-10 w-10" />
          </div>
          <h3 className="text-base font-bold text-slate-700">No Active Disputes</h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            There are no property boundary dispute cases matching your filter criteria. This land zone registry is clear.
          </p>
        </div>
      ) : (
        /* Disputes Table */
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  <th className="px-6 py-4">Case ID</th>
                  <th className="px-6 py-4">Parcel ID</th>
                  <th className="px-6 py-4">Complainant</th>
                  <th className="px-6 py-4">Filing Details</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {disputes.map((disp) => (
                  <tr key={disp.id} className="hover:bg-slate-50 transition-colors">
                    {/* Case ID */}
                    <td className="px-6 py-4 font-bold text-slate-500">{disp.id}</td>
                    
                    {/* Parcel ID link */}
                    <td className="px-6 py-4">
                      <Link to={`/parcel/${disp.parcelId}`} className="font-bold text-emerald-600 hover:underline">
                        {disp.parcelId}
                      </Link>
                    </td>

                    {/* Complainant info */}
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-800">{disp.complainantName}</div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <Phone className="h-3 w-3" /> {disp.complainantPhone}
                      </div>
                    </td>

                    {/* Date and description preview */}
                    <td className="px-6 py-4 max-w-sm">
                      <div className="text-slate-650 font-medium truncate">{disp.description}</div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-1 font-mono">
                        <Calendar className="h-3 w-3" /> filed: {disp.dateFiled}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase ${getDisputeStatusClass(disp.status)}`}>
                        {disp.status}
                      </span>
                    </td>

                    {/* Inspect link */}
                    <td className="px-6 py-4 text-right">
                      <Link
                        to={`/parcel/${disp.parcelId}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline"
                      >
                        Inspect Land
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Submission Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register Legal Land Dispute Case"
      >
        <form onSubmit={handleSubmit(handleReportDispute)} className="space-y-4 text-left">
          {/* Parcel ID */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Parcel Registration ID
            </label>
            <input
              type="text"
              {...registerField('parcelId')}
              className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.parcelId ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="e.g. PL-1024"
            />
            {errors.parcelId && (
              <p className="mt-1 text-xs text-red-500 font-semibold">{errors.parcelId.message}</p>
            )}
          </div>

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
              Phone Contact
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
              Detailed Claim Statement
            </label>
            <textarea
              rows={4}
              {...registerField('description')}
              className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.description ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="Describe what occurred, such as fencing encroachment or title deed double registration..."
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-500 font-semibold">{errors.description.message}</p>
            )}
          </div>

          <div className="flex gap-3 pt-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 py-3 border border-slate-205 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 active:scale-95 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={disputeMutation.isPending}
              className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-bold shadow-md shadow-rose-600/10 active:scale-95 transition-all disabled:opacity-50"
            >
              {disputeMutation.isPending ? 'Filing dispute claims...' : 'File Dispute'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Disputes;
