import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Search, 
  CheckCircle2
} from 'lucide-react';
import { apiService } from '../services/api';
import { useNotification } from '../context/NotificationContext';
import type { VerificationResult } from '../types';
import { Loader } from '../components/Loader';

const verificationSchema = z.object({
  parcelId: z.string().min(4, 'Please enter a valid Parcel ID (e.g. PL-1001)'),
  ownerName: z.string().min(3, 'Owner name must be at least 3 characters'),
  nationalId: z.string().min(8, 'Ghana Card PIN must be at least 8 characters (e.g. GHA-723491028-1)')
});

type VerificationFormValues = z.infer<typeof verificationSchema>;

export const Verification: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { showToast } = useNotification();
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const urlParcelId = searchParams.get('parcelId') || '';

  const {
    register: registerField,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<VerificationFormValues>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      parcelId: urlParcelId,
      ownerName: '',
      nationalId: ''
    }
  });

  // Prefill Parcel ID if available in URL parameters
  useEffect(() => {
    if (urlParcelId) {
      setValue('parcelId', urlParcelId);
    }
  }, [urlParcelId, setValue]);

  const handleVerify = async (data: VerificationFormValues) => {
    setIsVerifying(true);
    setResult(null);
    try {
      const res = await apiService.verifyLandOwnership(data.parcelId, data.ownerName, data.nationalId);
      setResult(res);
      if (res.success) {
        showToast('success', 'Verification Success', 'Ownership credentials matched successfully.');
      } else {
        showToast('warning', 'Verification Warning', res.message);
      }
    } catch (err) {
      showToast('error', 'Verification Error', 'Failed to perform identity checks.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleClearResult = () => {
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-left">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-800">Ownership Verification Center</h2>
        <p className="text-sm text-slate-500 mt-1">Cross-reference citizen credentials against official ministerial registries.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Verification Check Form */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-5">Identity Matching Query</h3>
          
          <form onSubmit={handleSubmit(handleVerify)} className="space-y-4">
            {/* Parcel ID */}
            <div>
              <label className="block text-xs font-bold text-slate-650 uppercase tracking-wider mb-2">
                Parcel Registration ID
              </label>
              <input
                type="text"
                {...registerField('parcelId')}
                className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                  errors.parcelId ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
                }`}
                placeholder="e.g. PL-1001"
              />
              {errors.parcelId && (
                <p className="mt-1 text-xs text-red-500 font-semibold">{errors.parcelId.message}</p>
              )}
            </div>

            {/* Owner Name */}
            <div>
              <label className="block text-xs font-bold text-slate-650 uppercase tracking-wider mb-2">
                Owner Full Name
              </label>
              <input
                type="text"
                {...registerField('ownerName')}
                className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                  errors.ownerName ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
                }`}
                placeholder="e.g. Kofi Mensah"
              />
              {errors.ownerName && (
                <p className="mt-1 text-xs text-red-500 font-semibold">{errors.ownerName.message}</p>
              )}
            </div>

            {/* Ghana Card */}
            <div>
              <label className="block text-xs font-bold text-slate-655 uppercase tracking-wider mb-2">
                Ghana Card PIN
              </label>
              <input
                type="text"
                {...registerField('nationalId')}
                className={`block w-full px-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                  errors.nationalId ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
                }`}
                placeholder="e.g. GHA-723491028-1"
              />
              {errors.nationalId && (
                <p className="mt-1 text-xs text-red-500 font-semibold">{errors.nationalId.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isVerifying}
              className="flex justify-center items-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-md shadow-emerald-500/10 disabled:opacity-50"
            >
              {isVerifying ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Querying database...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4.5 w-4.5" />
                  Perform Identity Audit
                </>
              )}
            </button>
          </form>
        </div>

        {/* Audit Results Panel */}
        <div className="space-y-6">
          {isVerifying && (
            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm text-center flex flex-col justify-center h-full min-h-[300px]">
              <Loader message="Performing biometric & registry matches..." />
            </div>
          )}

          {!isVerifying && !result && (
            <div className="bg-slate-50 border border-dashed border-slate-300 p-8 rounded-2xl text-center flex flex-col justify-center items-center min-h-[300px]">
              <div className="p-3 bg-white rounded-full text-slate-400 mb-3 shadow-sm border border-slate-100">
                <Search className="h-6 w-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-700">Awaiting Search Query</h4>
              <p className="text-xs text-slate-400 max-w-xs mt-1.5 leading-relaxed">
                Provide valid registration parameters in the input form to run real-time Ghana Card PIN identity matching.
              </p>
            </div>
          )}

          {/* Success Result */}
          {!isVerifying && result && result.success && (
            <div className="bg-white border border-emerald-200 rounded-2xl overflow-hidden shadow-lg animate-scale-up">
              <div className="bg-emerald-600 p-6 text-white flex items-center gap-3">
                <CheckCircle2 className="h-7 w-7 text-white flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-bold text-base">VERIFICATION MATCHED</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-100">Official registry certificate verified</span>
                </div>
              </div>
              
              <div className="p-6 space-y-4 text-xs">
                <p className="text-slate-650 leading-relaxed font-medium">
                  {result.message}
                </p>

                {result.owner && result.parcel && (
                  <div className="border-t border-slate-100 pt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-450 font-bold uppercase tracking-wider text-[9px]">Official Owner</span>
                      <span className="font-bold text-slate-800">{result.owner.fullName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-455 font-bold uppercase tracking-wider text-[9px]">Ghana Card PIN</span>
                      <span className="font-bold text-slate-705 font-mono">{result.owner.nationalId}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-455 font-bold uppercase tracking-wider text-[9px]">Plot Size</span>
                      <span className="font-bold text-slate-705">{result.parcel.sizeHectares} Hectares</span>
                    </div>
                    <div className="flex items-start justify-between">
                      <span className="text-slate-455 font-bold uppercase tracking-wider text-[9px] mt-0.5">Location</span>
                      <span className="font-bold text-slate-705 text-right truncate max-w-[180px]">{result.parcel.location}</span>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-100 flex gap-3">
                  <button
                    onClick={handleClearResult}
                    className="flex-1 py-2.5 border border-slate-200 rounded-xl font-semibold text-slate-600 hover:bg-slate-50 transition-colors text-center"
                  >
                    Clear Results
                  </button>
                  <Link
                    to={`/parcel/${result.parcel?.id}`}
                    className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-center shadow-md shadow-emerald-500/10"
                  >
                    View Title Deed
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Mismatch Result */}
          {!isVerifying && result && !result.success && (
            <div className="bg-white border border-red-200 rounded-2xl overflow-hidden shadow-lg animate-scale-up">
              <div className="bg-red-650 p-6 text-white flex items-center gap-3 bg-red-650 bg-rose-600">
                <ShieldAlert className="h-7 w-7 text-white flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-bold text-base">IDENTITY MISMATCH</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-rose-100">Discrepancies found during database match</span>
                </div>
              </div>
              
              <div className="p-6 space-y-4 text-xs">
                <p className="text-slate-655 leading-relaxed font-semibold text-slate-650">
                  {result.message}
                </p>

                <div className="border-t border-slate-100 pt-4 p-4 bg-red-50/50 rounded-xl space-y-3.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-450 font-bold uppercase text-[9px]">Biometric Ghana Card Match</span>
                    <span className={`inline-flex items-center gap-1 font-bold ${result.matchDetails?.idMatch ? 'text-emerald-700' : 'text-red-700'}`}>
                      {result.matchDetails?.idMatch ? 'MATCHED' : 'FAILED'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-450 font-bold uppercase text-[9px]">Registry Name Match</span>
                    <span className={`inline-flex items-center gap-1 font-bold ${result.matchDetails?.nameMatch ? 'text-emerald-700' : 'text-red-700'}`}>
                      {result.matchDetails?.nameMatch ? 'MATCHED' : 'FAILED'}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <span className="text-[10px] text-slate-400 font-medium leading-relaxed">
                    Note: Ownership mismatch warnings indicate potential fraud or outdated database files. If you believe this is an error, please report an issue.
                  </span>
                  
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={handleClearResult}
                      className="flex-1 py-2.5 border border-slate-200 rounded-xl font-semibold text-slate-600 hover:bg-slate-50 transition-colors text-center"
                    >
                      Clear Audit
                    </button>
                    {result.parcel && (
                      <Link
                        to={`/parcel/${result.parcel.id}`}
                        className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-center shadow-md shadow-rose-500/10"
                      >
                        File Conflict Case
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Verification;
