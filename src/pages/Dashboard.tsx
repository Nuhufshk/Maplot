import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Files, 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  Search, 
  ShieldCheck, 
  Map, 
  PlusCircle, 
  ArrowRight
} from 'lucide-react';
import { apiService } from '../services/api';
import { Loader } from '../components/Loader';
import { Modal } from '../components/Modal';
import { useNotification } from '../context/NotificationContext';

const disputeSchema = z.object({
  parcelId: z.string().min(4, 'Please enter a valid Parcel ID (e.g. PL-1001)'),
  complainantName: z.string().min(3, 'Complainant name must be at least 3 characters'),
  complainantPhone: z.string().min(10, 'Please enter a valid phone number'),
  description: z.string().min(10, 'Please enter a detailed description of the dispute (min 10 chars)')
});

type DisputeFormValues = z.infer<typeof disputeSchema>;

export const Dashboard: React.FC = () => {
  const queryClient = useQueryClient();
  const { showToast } = useNotification();
  const [isDisputeModalOpen, setIsDisputeModalOpen] = useState(false);

  // Zod forms for new dispute
  const {
    register: registerField,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<DisputeFormValues>({
    resolver: zodResolver(disputeSchema)
  });

  // Queries
  const { data: parcels, isLoading: loadingParcels } = useQuery({
    queryKey: ['parcels'],
    queryFn: () => apiService.getParcels()
  });

  const { data: owners, isLoading: loadingOwners } = useQuery({
    queryKey: ['owners'],
    queryFn: () => apiService.getOwners()
  });

  const { data: transactions, isLoading: loadingTransactions } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => apiService.getTransactions()
  });

  const { data: disputes, isLoading: loadingDisputes } = useQuery({
    queryKey: ['disputes'],
    queryFn: () => apiService.getDisputes()
  });

  // Mutation to create dispute
  const disputeMutation = useMutation({
    mutationFn: (data: DisputeFormValues) => apiService.createDispute(data),
    onSuccess: (newDispute) => {
      // Invalidate queries to trigger re-fetches
      queryClient.invalidateQueries({ queryKey: ['disputes'] });
      queryClient.invalidateQueries({ queryKey: ['parcels'] });
      showToast('success', 'Dispute Filed Successfully', `Dispute ID ${newDispute.id} was created for parcel ${newDispute.parcelId}.`);
      setIsDisputeModalOpen(false);
      reset();
    },
    onError: () => {
      showToast('error', 'Filing Failed', 'An error occurred while attempting to file the dispute.');
    }
  });

  const handleReportDispute = (data: DisputeFormValues) => {
    disputeMutation.mutate(data);
  };

  const isLoading = loadingParcels || loadingOwners || loadingTransactions || loadingDisputes;

  if (isLoading) {
    return <Loader message="Fetching registry records..." />;
  }

  // Calculate statistics
  const totalParcels = parcels?.length || 0;
  const totalOwners = owners?.length || 0;
  const activeDisputes = disputes?.filter(d => d.status !== 'Resolved').length || 0;
  const completedTransactions = transactions?.filter(t => t.status === 'Completed').length || 0;

  // Format currency
  const formatValuation = (value: number) => {
    return new Intl.NumberFormat('en-GH', {
      style: 'currency',
      currency: 'GHS',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="space-y-8 text-left">
      {/* Welcome Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800">Ministry Lands Dashboard</h2>
          <p className="text-sm text-slate-500 mt-1">Real-time statistics & administration controls for boundary audits.</p>
        </div>
        <button
          onClick={() => setIsDisputeModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-bold shadow-md shadow-rose-600/10 active:scale-95 transition-all"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          Report Dispute
        </button>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Parcels */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
            <Files className="h-24 w-24 text-emerald-900" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Total Parcels</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><Files className="h-5 w-5" /></div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-800 mt-4">{totalParcels}</h3>
          <span className="text-[10px] text-slate-400 font-medium block mt-1.5">Registered GIS shapes</span>
        </div>

        {/* Registered Owners */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
            <Users className="h-24 w-24 text-emerald-900" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Land Owners</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><Users className="h-5 w-5" /></div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-800 mt-4">{totalOwners}</h3>
          <span className="text-[10px] text-slate-400 font-medium block mt-1.5">Verified certificates issued</span>
        </div>

        {/* Active Disputes */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
            <AlertTriangle className="h-24 w-24 text-rose-950" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Active Disputes</span>
            <div className="p-2 bg-rose-50 text-rose-600 rounded-lg"><AlertTriangle className="h-5 w-5" /></div>
          </div>
          <h3 className="text-3xl font-extrabold text-rose-600 mt-4">{activeDisputes}</h3>
          <span className="text-[10px] text-rose-400 font-bold block mt-1.5">Contested parcel claims</span>
        </div>

        {/* Verified Transactions */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
            <TrendingUp className="h-24 w-24 text-emerald-900" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Verified Sales</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><TrendingUp className="h-5 w-5" /></div>
          </div>
          <h3 className="text-3xl font-extrabold text-slate-800 mt-4">{completedTransactions}</h3>
          <span className="text-[10px] text-slate-400 font-medium block mt-1.5">Deed transfers finalized</span>
        </div>
      </div>

      {/* Quick Actions Panel */}
      <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-5">Quick Registry Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link
            to="/search"
            className="flex flex-col items-center gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-center group"
          >
            <div className="p-3 bg-white text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors shadow-sm"><Search className="h-5 w-5" /></div>
            <span className="text-sm font-bold text-slate-700">Search Parcel</span>
          </Link>
          <Link
            to="/verify"
            className="flex flex-col items-center gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-center group"
          >
            <div className="p-3 bg-white text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors shadow-sm"><ShieldCheck className="h-5 w-5" /></div>
            <span className="text-sm font-bold text-slate-700">Verify Ownership</span>
          </Link>
          <Link
            to="/map"
            className="flex flex-col items-center gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-center group"
          >
            <div className="p-3 bg-white text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors shadow-sm"><Map className="h-5 w-5" /></div>
            <span className="text-sm font-bold text-slate-700">View GIS Map</span>
          </Link>
          <button
            onClick={() => setIsDisputeModalOpen(true)}
            className="flex flex-col items-center gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 transition-all text-center group w-full"
          >
            <div className="p-3 bg-white text-rose-600 rounded-xl group-hover:bg-rose-600 group-hover:text-white transition-colors shadow-sm"><AlertTriangle className="h-5 w-5" /></div>
            <span className="text-sm font-bold text-slate-700">Report Dispute</span>
          </button>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-150 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-800">Recent Transactions Registry</h3>
          <Link to="/search" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1.5">
            Audit Parcels
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                <th className="px-6 py-3.5">Deed Tx ID</th>
                <th className="px-6 py-3.5">Parcel ID</th>
                <th className="px-6 py-3.5">Seller Name</th>
                <th className="px-6 py-3.5">Buyer Name</th>
                <th className="px-6 py-3.5">Valuation</th>
                <th className="px-6 py-3.5">Audit Date</th>
                <th className="px-6 py-3.5">Registry Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {transactions?.slice(0, 6).map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-500">{tx.id}</td>
                  <td className="px-6 py-4">
                    <Link to={`/parcel/${tx.parcelId}`} className="font-bold text-emerald-600 hover:underline">
                      {tx.parcelId}
                    </Link>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-650 truncate max-w-[120px]">{tx.sellerName}</td>
                  <td className="px-6 py-4 font-medium text-slate-650 truncate max-w-[120px]">{tx.buyerName}</td>
                  <td className="px-6 py-4 font-bold text-slate-800">{formatValuation(tx.amount)}</td>
                  <td className="px-6 py-4 text-slate-450">{tx.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full font-bold text-[10px] ${
                      tx.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                      tx.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
              {(!transactions || transactions.length === 0) && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400">
                    No transactions registered in this database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Report Dispute Modal */}
      <Modal
        isOpen={isDisputeModalOpen}
        onClose={() => setIsDisputeModalOpen(false)}
        title="Report Property Boundary Dispute"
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
              placeholder="e.g. PL-1025"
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
              Complainant Phone Contact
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
              Dispute Statement / Description
            </label>
            <textarea
              rows={4}
              {...registerField('description')}
              className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.description ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="Describe boundary encroachment, double-sales issues, or inheritance dispute context..."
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
              {disputeMutation.isPending ? 'Filing dispute...' : 'File Dispute Case'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default Dashboard;
