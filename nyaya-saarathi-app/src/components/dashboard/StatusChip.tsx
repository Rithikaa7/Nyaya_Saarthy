import React from 'react';
import { CheckCircle2, HelpCircle, AlertTriangle, LifeBuoy } from 'lucide-react';

type StatusType = 'found' | 'clarify' | 'missing' | 'human';

interface StatusChipProps {
  status: StatusType;
}

const config: Record<StatusType, { label: string; cls: string; icon: React.ReactNode }> = {
  found:   { label: 'Found',               cls: 'chip-found',   icon: <CheckCircle2 className="w-3 h-3" /> },
  clarify: { label: 'Needs Clarification', cls: 'chip-clarify', icon: <HelpCircle   className="w-3 h-3" /> },
  missing: { label: 'Missing',             cls: 'chip-missing', icon: <AlertTriangle className="w-3 h-3" /> },
  human:   { label: 'Human Review',        cls: 'chip-human',   icon: <LifeBuoy      className="w-3 h-3" /> },
};

export const StatusChip = ({ status }: StatusChipProps) => {
  const { label, cls, icon } = config[status] ?? config['missing'];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full font-semibold whitespace-nowrap ${cls}`}>
      {icon}
      {label}
    </span>
  );
};