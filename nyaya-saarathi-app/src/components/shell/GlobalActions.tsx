import React from 'react';
import { LifeBuoy, Trash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const GlobalActions = () => {
  return (
    <div className="border-t border-[#e2e8f0] pt-3 mt-2 space-y-0.5">
      <Link
        href="/help"
        className="flex items-center gap-2.5 text-[13px] text-[#475569] hover:text-[#2563eb] hover:bg-[#eff6ff] px-3 py-2 rounded-lg transition-all"
      >
        <LifeBuoy className="w-4 h-4 shrink-0" />
        Get human help
        <ExternalLink className="w-3 h-3 ml-auto opacity-40" />
      </Link>
      <button className="w-full flex items-center gap-2.5 text-[13px] text-[#475569] hover:text-[#dc2626] hover:bg-red-50 px-3 py-2 rounded-lg transition-all">
        <Trash2 className="w-4 h-4 shrink-0" />
        Delete my session
      </button>
    </div>
  );
};