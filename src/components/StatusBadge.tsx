import type { ComponentType } from 'react';
import { ShieldCheck, AlertTriangle, HelpCircle, XCircle, ShoppingBag } from 'lucide-react';
import type { ParcelStatus } from '../types';

interface StatusBadgeProps {
  status: ParcelStatus | string;
  size?: 'sm' | 'md';
}

export const StatusBadge = ({ status, size = 'sm' }: StatusBadgeProps) => {
  const normStatus = status.toLowerCase() as Lowercase<ParcelStatus> | string;

  const config: Record<string, { bg: string; text: string; dot: string; label: string; icon: ComponentType<{ className?: string }> }> = {
    verified: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
      text: 'text-emerald-700',
      dot: 'bg-emerald-500',
      label: 'Verified',
      icon: ShieldCheck
    },
    pending: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200/60',
      text: 'text-amber-700',
      dot: 'bg-amber-500',
      label: 'Pending',
      icon: HelpCircle
    },
    disputed: {
      bg: 'bg-rose-50 text-rose-700 border-rose-200/60',
      text: 'text-rose-700',
      dot: 'bg-rose-500',
      label: 'Disputed',
      icon: AlertTriangle
    },
    sold: {
      bg: 'bg-slate-100 text-slate-700 border-slate-300/60',
      text: 'text-slate-700',
      dot: 'bg-slate-500',
      label: 'Sold',
      icon: XCircle
    },
    available: {
      bg: 'bg-blue-50 text-blue-700 border-blue-200/60',
      text: 'text-blue-700',
      dot: 'bg-blue-500',
      label: 'Available',
      icon: ShoppingBag
    }
  };

  const current = config[normStatus] || {
    bg: 'bg-slate-50 text-slate-600 border-slate-200',
    text: 'text-slate-600',
    dot: 'bg-slate-400',
    label: status,
    icon: HelpCircle
  };

  const Icon = current.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition-all ${
      size === 'sm' ? 'text-xs' : 'text-sm px-3 py-1'
    } ${current.bg}`}>
      <Icon className={`${size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'}`} />
      <span>{current.label}</span>
    </span>
  );
};
export default StatusBadge;
