import React from 'react';

interface LoaderProps {
  message?: string;
  fullPage?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Loader: React.FC<LoaderProps> = ({ 
  message = 'Loading details...', 
  fullPage = false,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-3',
    lg: 'h-16 w-16 border-4'
  };

  const content = (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <div className="relative">
        {/* Outer glowing track */}
        <div className={`${sizeClasses[size]} rounded-full border-slate-100 animate-pulse`} />
        {/* Inner spinner */}
        <div className={`absolute top-0 left-0 ${sizeClasses[size]} rounded-full border-t-emerald-600 border-r-transparent border-b-transparent border-l-transparent animate-spin`} />
      </div>
      {message && (
        <p className="mt-4 text-sm font-medium text-slate-500 animate-pulse">
          {message}
        </p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
export default Loader;
