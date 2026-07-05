import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { User, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const registerSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters long'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters long'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  confirmPassword: z.string(),
  role: z.enum(['Citizen', 'Surveyor'])
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const Register: React.FC = () => {
  const { register } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      role: 'Citizen'
    }
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsSubmitting(true);
    try {
      const success = await register(data.fullName, data.email, data.phone, data.role);
      if (success) {
        showToast('success', 'Account Created!', 'Your citizen credentials have been registered successfully.');
        navigate('/dashboard');
      } else {
        showToast('error', 'Registration Failed', 'An error occurred during account creation.');
      }
    } catch (err) {
      showToast('error', 'Registration Error', 'An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="text-left">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800">Create Account</h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Register with the National Land Registry portal.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
            Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              {...registerField('fullName')}
              className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.fullName ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="e.g. Kofi Mensah"
            />
          </div>
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-500 font-semibold">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Mail className="h-4.5 w-4.5" />
            </div>
            <input
              type="email"
              {...registerField('email')}
              className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.email ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="e.g. kofi.mensah@maplot.gov.gh"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-red-500 font-semibold">{errors.email.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
            Phone Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Phone className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              {...registerField('phone')}
              className={`block w-full pl-10 pr-4 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.phone ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="e.g. +233 24 123 4567"
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500 font-semibold">{errors.phone.message}</p>
          )}
        </div>

        {/* Role Select */}
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
            Account Type
          </label>
          <select
            {...registerField('role')}
            className="block w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all cursor-pointer"
          >
            <option value="Citizen">Citizen / Land Buyer</option>
            <option value="Surveyor">Registered Land Surveyor</option>
          </select>
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Lock className="h-4.5 w-4.5" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              {...registerField('password')}
              className={`block w-full pl-10 pr-10 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.password ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-500 font-semibold">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Lock className="h-4.5 w-4.5" />
            </div>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              {...registerField('confirmPassword')}
              className={`block w-full pl-10 pr-10 py-2.5 rounded-xl border bg-slate-50 text-slate-800 text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all ${
                errors.confirmPassword ? 'border-red-300 ring-red-100 ring-2' : 'border-slate-200'
              }`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showConfirmPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-red-500 font-semibold">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex justify-center items-center gap-2 w-full py-3 mt-2 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-md shadow-emerald-600/10 disabled:opacity-50"
        >
          {isSubmitting ? 'Registering Account...' : 'Create Secure Account'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-slate-400">
          Already registered?{' '}
          <Link
            to="/login"
            className="font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            Access Portal
          </Link>
        </p>
      </div>
    </div>
  );
};
export default Register;
