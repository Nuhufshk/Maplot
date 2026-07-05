import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address')
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const ForgotPassword: React.FC = () => {
  const { showToast } = useNotification();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema)
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    setIsSubmitting(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSuccess(true);
    showToast(
      'success',
      'Recovery Email Sent',
      `A password reset link was dispatched to ${data.email}.`
    );
  };

  return (
    <div>
      <div className="text-left">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800">Recover Password</h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Enter your registered email to request a reset link.
        </p>
      </div>

      {isSuccess ? (
        <div className="mt-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-100 text-left">
          <h4 className="text-sm font-bold text-emerald-800">Email Dispatched!</h4>
          <p className="mt-2 text-xs text-emerald-600 leading-relaxed font-medium">
            We have emailed you a secure recovery link. Please check your inbox (and spam folder) and follow the instructions to set up a new password.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 mt-4 text-xs font-bold text-emerald-800 hover:text-emerald-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          {/* Email field */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <input
                type="email"
                {...registerField('email')}
                className={`block w-full pl-10 pr-4 py-3 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                  errors.email ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
                }`}
                placeholder="e.g. name@maplot.gov.gh"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-red-500 font-semibold">{errors.email.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex justify-center items-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-md shadow-emerald-600/10 disabled:opacity-50"
          >
            {isSubmitting ? 'Sending Link...' : (
              <>
                <Send className="h-4 w-4" />
                Dispatch Recovery Link
              </>
            )}
          </button>

          <div className="text-center pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Cancel and Return
            </Link>
          </div>
        </form>
      )}
    </div>
  );
};
export default ForgotPassword;
