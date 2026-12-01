import React from 'react';

export const PageLoader: React.FC = () => (
  <div className="flex-1 min-h-[240px] flex items-center justify-center p-8">
    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-500">
      <span className="w-4 h-4 rounded-full border-2 border-slate-300 border-t-blue-600 animate-spin" />
      <span>Loading...</span>
    </div>
  </div>
);

