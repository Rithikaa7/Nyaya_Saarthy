import React, { Suspense } from 'react';
import { AppHeader } from './AppHeader';
import { DisclaimerBanner } from './DisclaimerBanner';
import { ModeBanner } from './ModeBanner';
import { StepNavigator } from './StepNavigator';
import { GlobalActions } from './GlobalActions';
import { AppFooter } from './AppFooter';

export const Shell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f0f4ff] text-[#0f172a]">
      <DisclaimerBanner />
      <ModeBanner />
      <AppHeader />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col bg-white border-r border-[#e2e8f0] w-60 shrink-0 overflow-y-auto shadow-sm">
          <Suspense fallback={<div className="p-4 text-sm text-[#94a3b8]">Loading navigation...</div>}>
            <StepNavigator />
          </Suspense>
          <div className="p-4 pb-5">
            <GlobalActions />
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto relative bg-[#f0f4ff] bg-grid">
          <div className="pointer-events-none fixed inset-0 z-0"
            style={{
              background: 'radial-gradient(ellipse 70% 50% at 60% -10%, rgba(59,130,246,0.06) 0%, transparent 70%)'
            }}
          />
          <div className="relative z-10">
            {children}
          </div>
        </main>
      </div>

      <AppFooter />
    </div>
  );
};