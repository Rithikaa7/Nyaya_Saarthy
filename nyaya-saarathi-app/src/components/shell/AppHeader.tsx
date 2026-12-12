import React from 'react';
import Link from 'next/link';
import { Scale } from 'lucide-react';

export const AppHeader = () => {
  return (
    <header className="w-full bg-white border-b border-[#e2e8f0] h-14 flex items-center justify-between px-6 z-50 sticky top-0 shadow-sm">
      <Link href="/" className="flex items-center gap-3 cursor-pointer group">
        <div className="w-8 h-8 bg-gradient-to-br from-[#2563eb] to-[#3b82f6] rounded-lg flex items-center justify-center shadow-[0_2px_10px_rgba(37,99,235,0.3)] group-hover:shadow-[0_4px_16px_rgba(37,99,235,0.45)] transition-shadow">
          <Scale className="w-4 h-4 text-white" />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-bold text-[15px] text-[#1e3a8a] tracking-tight">Nyaya Saarathi</span>
          <span className="text-[9px] text-[#64748b] font-medium tracking-widest uppercase">Legal Aid Preparation</span>
        </div>
      </Link>

      <div className="flex items-center gap-3">
        <button className="text-xs font-medium text-[#64748b] hover:text-[#2563eb] px-3 py-1.5 rounded-full hover:bg-[#eff6ff] transition-all border border-transparent hover:border-[rgba(59,130,246,0.2)]">
          தமிழ் / EN
        </button>
      </div>
    </header>
  );
};