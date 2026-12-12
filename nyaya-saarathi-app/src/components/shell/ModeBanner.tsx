"use client";
import React from 'react';
import { FlaskConical, WifiOff } from 'lucide-react';
import { useCaseStore } from '@/store/CaseContext';

export const ModeBanner = () => {
  const { mode, apiError } = useCaseStore();

  if (apiError) {
    return (
      <div
        role="alert"
        aria-live="assertive"
        className="bg-red-50 border-b border-red-200 text-red-700 text-xs font-medium py-2 px-6 flex items-center justify-center gap-2"
      >
        <WifiOff className="w-3.5 h-3.5 shrink-0" />
        <span>API error — {apiError}. Backend may be offline. Operating in demo mode.</span>
      </div>
    );
  }

  if (mode === 'demo') {
    return (
      <div
        role="status"
        className="bg-amber-50 border-b border-amber-200 text-amber-700 text-[11px] font-semibold py-1.5 px-6 flex items-center justify-center gap-2 tracking-wide"
      >
        <FlaskConical className="w-3.5 h-3.5 shrink-0 text-amber-500" />
        DEMO MODE — Synthetic data only. Arun&apos;s fictional case for demonstration purposes.
      </div>
    );
  }

  return null;
};
