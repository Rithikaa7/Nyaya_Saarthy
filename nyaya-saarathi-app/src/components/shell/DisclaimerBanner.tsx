import React from 'react';

export const DisclaimerBanner = () => {
  return (
    <div className="bg-[#eff6ff] border-b border-[#bfdbfe] text-[#3b5898] text-[11px] py-1.5 px-6 flex items-center justify-center gap-2 z-50 tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] animate-pulse inline-block shrink-0" />
      <span>Preparation tool only — not legal advice. Does not determine eligibility or predict legal outcomes.</span>
    </div>
  );
};