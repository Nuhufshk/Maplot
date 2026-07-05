import React from 'react';

export const MapLegend: React.FC = () => {
  const legendItems = [
    { label: 'Verified Ownership', color: 'bg-emerald-500 border-emerald-600', description: 'Certified title & ownership' },
    { label: 'Pending Verification', color: 'bg-amber-500 border-amber-600', description: 'Under review or initial survey stage' },
    { label: 'Disputed Claims', color: 'bg-rose-500 border-rose-600', description: 'Active conflicts or court cases filed' },
    { label: 'Sold / Transferred', color: 'bg-slate-500 border-slate-600', description: 'Closed transactions, waiting title reissue' },
    { label: 'Available (State Land)', color: 'bg-blue-500 border-blue-600', description: 'Unallocated public government land' }
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-lg p-4 max-w-xs w-full pointer-events-auto">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
        Parcel Status Legend
      </h4>
      <div className="flex flex-col gap-3">
        {legendItems.map((item, index) => (
          <div key={index} className="flex items-start gap-3">
            <span className={`w-4 h-4 rounded border-2 flex-shrink-0 mt-0.5 shadow-sm ${item.color}`} />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-700">{item.label}</span>
              <span className="text-[10px] text-slate-400 leading-tight">{item.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default MapLegend;
