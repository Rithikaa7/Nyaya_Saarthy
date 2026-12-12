"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CheckCircle2, Circle, Lock } from 'lucide-react';

const steps = [
  { id: 1, name: 'Welcome',         path: '/welcome'      },
  { id: 2, name: 'Tell Your Story', path: '/intake'       },
  { id: 3, name: 'Choose Pathway',  path: '/pathway'      },
  { id: 4, name: 'Requirements',    path: '/requirements' },
  { id: 5, name: 'Upload Docs',     path: '/upload'       },
  { id: 6, name: 'Evidence Map',    path: '/evidence-map' },
  { id: 7, name: 'Clarification',   path: '/clarify'      },
  { id: 8, name: 'Dashboard',       path: '/dashboard'    },
  { id: 9, name: 'Review & Export', path: '/review'       },
];

const DEMO_DONE_PATHS = new Set(['/welcome', '/intake', '/pathway', '/requirements', '/upload']);

export const StepNavigator = () => {
  const pathname = usePathname();

  const getStatus = (step: typeof steps[0]) => {
    if (pathname === step.path) return 'current';
    const currentIdx = steps.findIndex(s => s.path === pathname);
    const stepIdx    = steps.findIndex(s => s.path === step.path);
    if (currentIdx === -1) {
      if (DEMO_DONE_PATHS.has(step.path)) return 'done';
      return 'locked';
    }
    if (stepIdx < currentIdx) return 'done';
    if (stepIdx > currentIdx) return 'locked';
    return 'current';
  };

  return (
    <nav className="w-60 p-4 flex flex-col h-full overflow-y-auto">
      <div className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-widest mb-4 px-2">
        Preparation Steps
      </div>
      <ul className="space-y-0.5 flex-1">
        {steps.map((step) => {
          const status = getStatus(step);
          return (
            <li key={step.id}>
              <Link
                href={status === 'locked' ? '#' : step.path}
                onClick={status === 'locked' ? (e) => e.preventDefault() : undefined}
                className={[
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group',
                  status === 'current'
                    ? 'bg-[#eff6ff] border border-[#bfdbfe] text-[#1d4ed8]'
                    : status === 'done'
                    ? 'hover:bg-[#f8faff] text-[#475569]'
                    : 'cursor-not-allowed opacity-40 text-[#94a3b8]',
                ].join(' ')}
              >
                <div className={`w-5 h-5 flex-shrink-0 flex items-center justify-center ${
                  status === 'done'    ? 'text-[#22c55e]' :
                  status === 'current' ? 'text-[#2563eb]' : 'text-[#cbd5e1]'
                }`}>
                  {status === 'done'    && <CheckCircle2 className="w-4 h-4" />}
                  {status === 'current' && <Circle className="w-4 h-4 fill-[rgba(37,99,235,0.15)]" />}
                  {status === 'locked'  && <Lock className="w-3.5 h-3.5" />}
                </div>

                <span className={`text-[13px] font-medium leading-none ${
                  status === 'current'
                    ? 'text-[#1d4ed8] font-semibold'
                    : status === 'done'
                    ? 'group-hover:text-[#0f172a]'
                    : ''
                } transition-colors`}>
                  {step.name}
                </span>

                {status === 'current' && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#3b82f6] animate-pulse" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};