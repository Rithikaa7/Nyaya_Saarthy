/* eslint-disable */
"use client";
import React from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, FileCheck, Map as MapIcon, AlertTriangle, Clock, LifeBuoy } from 'lucide-react';
import Link from 'next/link';
import { useCaseStore } from '@/store/CaseContext';

const StatusChip = ({ status }: { status: 'found' | 'clarify' | 'missing' | 'human' }) => {
  const map = {
    found:   { label: 'Found',               cls: 'chip-found'   },
    clarify: { label: 'Needs Clarification', cls: 'chip-clarify' },
    missing: { label: 'Missing',             cls: 'chip-missing'  },
    human:   { label: 'Human Review',        cls: 'chip-human'   },
  };
  const { label, cls } = map[status] ?? map['missing'];
  return <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold whitespace-nowrap ${cls}`}>{label}</span>;
};

export default function DashboardPage() {
  const { requirements } = useCaseStore();

  const found   = requirements.filter(r => r.status === 'found').length;
  const clarify = requirements.filter(r => r.status === 'clarify').length;
  const missing = requirements.filter(r => r.status === 'missing').length;
  const total   = requirements.length || 5;
  const pct     = Math.round((found / total) * 100);

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 animate-fade-in-up">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] mb-3">
            <FileCheck className="w-3 h-3" /> Unpaid Wages Pathway
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight">Readiness Dashboard</h1>
          <p className="text-[#64748b] text-[13px] mt-1">Tracks preparation completeness — not legal merit or probability of success.</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Link href="/evidence-map">
            <button className="btn-secondary px-4 py-2.5 rounded-xl text-[13px] font-medium inline-flex items-center gap-2">
              <MapIcon className="w-4 h-4" /> Evidence Map
            </button>
          </Link>
          <Link href="/review">
            <button className="btn-primary px-5 py-2.5 rounded-xl text-[13px] font-semibold inline-flex items-center gap-2">
              Review & Export <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 animate-fade-in-up delay-100">
        {[
          { label: 'Items Found',     value: found,    color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
          { label: 'Need Clarifying', value: clarify,  color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
          { label: 'Missing',         value: missing,  color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
          { label: 'Readiness',       value: `${pct}%`,color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4 text-center border" style={{ background: s.bg, borderColor: s.border }}>
            <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
            <p className="text-[11px] text-[#64748b] mt-1 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="glass rounded-xl p-5 mb-6 animate-fade-in-up delay-200">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-[12px] font-semibold text-[#475569] uppercase tracking-wider">Statutory Readiness Index</span>
          <span className="text-[13px] font-bold text-[#2563eb]">{pct}% Complete ({found}/{total} Verified)</span>
        </div>
        <div className="progress-track h-2.5">
          <div className="progress-fill h-full" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-[11px] text-[#94a3b8] mt-2">Payment of Wages Act, 1936 §15(2) · Limitation Status: Within Period</p>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Checklist */}
        <div className="lg:col-span-2 animate-fade-in-up delay-200">
          <div className="glass rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#e2e8f0] flex justify-between items-center bg-[#f8faff]">
              <h3 className="font-bold text-[#0f172a]">Requirement Checklist</h3>
              <span className="text-[10px] text-[#94a3b8] font-medium">Source: NALSA · Updated today</span>
            </div>
            <div className="divide-y divide-[#e2e8f0]">
              {(requirements.length > 0 ? requirements : [
                { id: '1', title: 'Employment Details',     docs: 1, status: 'clarify', note: 'Start date reported as January; letter says 1 February 2026' },
                { id: '2', title: 'Salary Information',     docs: 2, status: 'found',   note: '₹15,000/month — confirmed in Employment Agreement, Cl. 4' },
                { id: '3', title: 'Payment Records',        docs: 1, status: 'clarify', note: 'Bank statement covers Feb; Jan credits unconfirmed' },
                { id: '4', title: 'Employer Communication', docs: 1, status: 'found',   note: 'Employer message re: March salary available as source' },
                { id: '5', title: 'Applicable Requirements',docs: 0, status: 'human',   note: 'Confirm correct requirements with legal-aid support' },
              ]).map((req: any) => (
                <div key={req.id} className="px-6 py-4 flex items-start justify-between gap-4 hover:bg-[#f8faff] transition-colors">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`mt-0.5 w-4 h-4 flex-shrink-0 ${
                      req.status === 'found'   ? 'text-[#16a34a]' :
                      req.status === 'clarify' ? 'text-[#d97706]' :
                      req.status === 'missing' ? 'text-[#dc2626]' : 'text-[#7c3aed]'
                    }`}>
                      {req.status === 'found'   && <CheckCircle2 className="w-4 h-4" />}
                      {req.status === 'clarify' && <HelpCircle   className="w-4 h-4" />}
                      {req.status === 'missing' && <AlertTriangle className="w-4 h-4" />}
                      {req.status === 'human'   && <LifeBuoy      className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-[14px] text-[#0f172a]">{req.title}</h4>
                      <p className="text-[11px] text-[#94a3b8] mt-0.5">{req.note || `${req.docs} supporting source${req.docs !== 1 ? 's' : ''}`}</p>
                    </div>
                  </div>
                  <StatusChip status={req.status as any} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-4 animate-fade-in-up delay-300">
          {/* Action needed */}
          <div className="glass rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#fde68a] bg-[#fffbeb]">
              <h3 className="font-bold text-[#b45309] flex items-center gap-2 text-[14px]">
                <AlertTriangle className="w-4 h-4" /> Action Needed
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="conflict-band p-4 rounded-xl">
                <p className="text-[13px] font-semibold text-[#92400e] mb-1">Conflict: Start Date</p>
                <p className="text-[11px] text-[#78716c] mb-3 leading-relaxed">Your story says January, but the employment letter says 1 February 2026.</p>
                <Link href="/clarify">
                  <button className="w-full bg-[#fffbeb] hover:bg-[#fef3c7] border border-[#fde68a] text-[#b45309] py-2 rounded-lg text-[12px] font-semibold transition-all">
                    Resolve Conflict →
                  </button>
                </Link>
              </div>
              <div className="missing-band p-4 rounded-xl">
                <p className="text-[13px] font-semibold text-[#991b1b] mb-1">Missing: Unpaid Months</p>
                <p className="text-[11px] text-[#78716c] mb-3 leading-relaxed">Which specific months were you not paid?</p>
                <Link href="/clarify">
                  <button className="w-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 py-2 rounded-lg text-[12px] font-semibold transition-all">
                    Answer Question →
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Quick nav */}
          <div className="glass rounded-2xl p-4 space-y-1">
            <p className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-wider mb-3">Quick Navigation</p>
            {[
              { label: 'View Evidence Map',  path: '/evidence-map', icon: MapIcon },
              { label: 'Clarification Loop', path: '/clarify',      icon: HelpCircle },
              { label: 'Review & Export',    path: '/review',       icon: FileCheck },
              { label: 'Get Human Help',     path: '/help',         icon: LifeBuoy },
            ].map(({ label, path, icon: Icon }) => (
              <Link key={label} href={path} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#eff6ff] transition-all group">
                <Icon className="w-4 h-4 text-[#94a3b8] group-hover:text-[#2563eb] transition-colors" />
                <span className="text-[13px] text-[#475569] group-hover:text-[#1d4ed8] transition-colors">{label}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-auto text-[#94a3b8] group-hover:text-[#3b82f6] transition-colors opacity-0 group-hover:opacity-100" />
              </Link>
            ))}
          </div>

          <div className="p-4 rounded-xl border border-[#bfdbfe] bg-[#eff6ff]">
            <p className="text-[11px] text-[#3b5898] leading-relaxed">
              This dashboard shows preparation progress, not eligibility. Having all items marked &ldquo;Found&rdquo; does not guarantee a successful claim.
            </p>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#64748b] px-1">
            <Clock className="w-3.5 h-3.5 text-[#94a3b8]" />
            <span>Limitation: 42 days remaining</span>
          </div>
        </div>
      </div>
    </div>
  );
}
