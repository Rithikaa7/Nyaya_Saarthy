import React from 'react';

export const AppFooter = () => {
  return (
    <footer className="border-t border-[#e2e8f0] bg-white px-6 py-3 text-center">
      <p className="text-[11px] text-[#94a3b8] tracking-wide">
        © 2026 Nyaya Saarathi · Preparation tool only, not legal advice ·{' '}
        <span className="text-[#3b82f6] cursor-pointer hover:underline">Privacy</span> ·{' '}
        <span className="text-[#3b82f6] cursor-pointer hover:underline">Terms</span>
      </p>
    </footer>
  );
};