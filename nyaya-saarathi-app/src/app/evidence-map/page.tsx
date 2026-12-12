"use client";
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Loader2, FileText, User, GitBranch, ArrowRight, Info, Link2, Search } from 'lucide-react';
import { useCaseStore } from '@/store/CaseContext';

const EvidenceNode = ({
  label, sub, type, selected, onClick, className = ''
}: {
  label: string;
  sub?: string;
  type: 'user' | 'document' | 'conflict';
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}) => {
  const styles: Record<string, string> = {
    user:     'border-[#bfdbfe] bg-[#eff6ff] hover:bg-[#dbeafe]',
    document: 'border-[#c7d2fe] bg-[#eef2ff] hover:bg-[#e0e7ff]',
    conflict: 'border-[#fde68a] bg-[#fffbeb] hover:bg-[#fef3c7]',
  };
  const icons: Record<string, React.ReactNode> = {
    user:     <User       className="w-4 h-4 text-[#2563eb]"  />,
    document: <FileText   className="w-4 h-4 text-[#4f46e5]"  />,
    conflict: <AlertCircle className="w-4 h-4 text-[#d97706]" />,
  };

  return (
    <button
      onClick={onClick}
      className={[
        'w-full text-left p-4 rounded-xl border transition-all duration-300 shadow-sm relative z-10',
        styles[type] ?? '',
        selected
          ? 'ring-2 ring-offset-2 ring-[rgba(37,99,235,0.6)] shadow-md scale-[1.02]'
          : 'hover:shadow-md hover:-translate-y-0.5',
        className
      ].join(' ')}
    >
      <div className="flex items-center gap-2 mb-1.5">
        {icons[type]}
        <span className="text-[13px] font-bold text-[#0f172a]">{label}</span>
      </div>
      {sub && <p className="text-[11px] text-[#475569] pl-6 leading-relaxed">{sub}</p>}
    </button>
  );
};

type DetailRecord = {
  title: string;
  body: string;
  excerpt?: string;
  source?: string;
};

export default function EvidenceMapPage() {
  const { conflicts, extractAndLoadEvidence, isLoading, mode, caseId } = useCaseStore();
  const fetchedRef = useRef(false);
  const [selectedNode, setSelectedNode] = useState<string | null>('conflict-0');
  const [viewMode, setViewMode] = useState<'graph' | 'timeline'>('graph');

  useEffect(() => {
    if (caseId && mode === 'live' && !fetchedRef.current) {
      fetchedRef.current = true;
      extractAndLoadEvidence();
    }
  }, [extractAndLoadEvidence, mode, caseId]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-24 px-4 flex flex-col items-center justify-center">
        <div className="glass rounded-2xl p-10 flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-[#3b82f6]" />
          <p className="text-[#475569] font-medium text-[15px]">Extracting facts and analyzing evidence&hellip;</p>
          <p className="text-[11px] text-[#94a3b8]">Parsing documents &middot; Building provenance graph &middot; Detecting conflicts</p>
        </div>
      </div>
    );
  }

  const demoNodes: Array<{ id: string; type: 'user' | 'document' | 'conflict'; label: string; sub: string; }> = [
    { id: 'user-0',     type: 'user',     label: 'Arun (Worker)',        sub: 'Stated Start: Jan 2026 \u00b7 Pay: \u20b915,000/mo' },
    { id: 'doc-letter', type: 'document', label: 'Employment Agreement', sub: 'Date: 1 Feb 2026 \u00b7 Cl 4' },
    { id: 'doc-bank',   type: 'document', label: 'SBI Bank Statement',   sub: 'Feb credit \u00b7 No Jan credits' },
    { id: 'doc-msg',    type: 'document', label: 'Supervisor Chat',      sub: 'March payment promised' },
    { id: 'conflict-0', type: 'conflict', label: 'Discrepancy: Start Date', sub: 'User: Jan 2026 \u2260 Doc: 1 Feb 2026' },
  ];

  const detailMap: Record<string, DetailRecord> = {
    "user-0": {
      title: "Arun\u2019s Statement",
      body: "User-reported intake data. Not yet independently verified against documents.",
      excerpt: "\u201cI started working in January 2026. My monthly salary is \u20b915,000\u2026\u201d",
      source: "Intake form \u2014 Step 2",
    },
    "doc-letter": {
      title: "Employment Agreement",
      body: "PDF parsed verbatim. Salary and start date extracted with exact provenance.",
      excerpt: "\u201cYour date of joining will be 1 February 2026. Monthly remuneration: \u20b915,000.\u201d",
      source: "Employment_Agreement_2026.pdf \u00b7 Page 2, Cl. 4",
    },
    "doc-bank": {
      title: "SBI Bank Statement",
      body: "Folio entries scanned. Feb salary credit confirmed. No NEFT credits posted after 15 Dec 2025.",
      excerpt: "Folio 3881: Zero NEFT credits post-15 Dec 2025.",
      source: "SBI_Statement_Nov2025_Feb2026.pdf \u00b7 Folio 3881",
    },
    "doc-msg": {
      title: "Supervisor Chat Transcript",
      body: "Text extracted from uploaded .txt. Employer acknowledges withheld transfer.",
      excerpt: "\u201cMarch salary will be paid by 10 April.\u201d",
      source: "Supervisor_Notice_Transcript.txt \u00b7 Line 42",
    },
    "conflict-0": {
      title: "Chronology Discrepancy",
      body: "Two different start dates have been extracted from different sources. This conflict has not been resolved yet.",
      excerpt: "Statement: January 2026 \u2260 Letter: 1 February 2026",
      source: "Rule #D-802 \u2014 Cross-source date validation",
    },
  };

  const active = selectedNode ? (detailMap[selectedNode] ?? null) : null;

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 md:px-6 flex flex-col min-h-[80vh]">
      <div className="mb-6 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] mb-3">
          <GitBranch className="w-3 h-3" /> Step 5 &mdash; Evidence Map
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-1">Evidence Map</h1>
        <p className="text-[#475569] text-[14px]">
          Every fact linked to its source. We found{' '}
          <span className="font-bold text-[#d97706] bg-[#fffbeb] px-1.5 py-0.5 rounded">{conflicts.length || 1} conflict{(conflicts.length || 1) !== 1 ? 's' : ''}</span>{' '}
          that need review.
        </p>
      </div>

      <div className="flex-1 glass rounded-2xl overflow-hidden flex flex-col lg:flex-row animate-fade-in-up delay-100">
        
        {/* GRAPH PANEL */}
        <div className="flex-1 p-8 border-b lg:border-b-0 lg:border-r border-[#e2e8f0] bg-[#f8faff] relative overflow-hidden">
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[length:24px_24px] pointer-events-none" />
          
          <div className="flex items-center justify-between mb-8 relative z-10">
            <p className="text-[11px] font-bold text-[#64748b] uppercase tracking-widest flex items-center gap-2">
              <span>{viewMode === 'graph' ? 'Provenance Graph' : 'Chronological Timeline'}</span>
              <span className="lowercase font-normal text-[#94a3b8]">&middot; Click to inspect</span>
            </p>
            <div className="flex items-center gap-1 bg-[#f1f5f9] p-1 rounded-lg border border-[#e2e8f0]">
              <button 
                onClick={() => setViewMode('graph')} 
                className={`px-3 py-1.5 rounded-md text-[11px] font-bold transition-all ${viewMode === 'graph' ? 'bg-white text-[#2563eb] shadow-sm' : 'text-[#64748b] hover:text-[#0f172a]'}`}
              >
                Graph
              </button>
              <button 
                onClick={() => setViewMode('timeline')} 
                className={`px-3 py-1.5 rounded-md text-[11px] font-bold transition-all ${viewMode === 'timeline' ? 'bg-white text-[#2563eb] shadow-sm' : 'text-[#64748b] hover:text-[#0f172a]'}`}
              >
                Timeline
              </button>
            </div>
          </div>

          {viewMode === 'graph' ? (
            <div className="relative max-w-2xl mx-auto flex flex-col items-center">
              
              {/* ROW 1: USER */}
              <div className="w-full max-w-sm">
                <EvidenceNode {...demoNodes[0]} selected={selectedNode === demoNodes[0].id} onClick={() => setSelectedNode(demoNodes[0].id)} />
              </div>

              {/* CONNECTION: USER -> DOCS */}
              <div className="w-px h-8 bg-gradient-to-b from-[#60a5fa] to-[#818cf8]" />
              <div className="w-[66%] h-px bg-[#818cf8] relative">
                <div className="absolute left-0 -top-px w-px h-6 bg-[#818cf8]" />
                <div className="absolute left-1/2 -top-px w-px h-6 bg-[#818cf8]" />
                <div className="absolute right-0 -top-px w-px h-6 bg-[#818cf8]" />
              </div>
              <div className="w-full flex justify-center mt-6">
                 <span className="text-[10px] text-[#4f46e5] font-semibold bg-[#eef2ff] px-3 py-1 rounded-full shadow-sm border border-[#c7d2fe] flex items-center gap-1 absolute -mt-9 z-20">
                   <Link2 className="w-3 h-3" /> cross-referenced with
                 </span>
              </div>

              {/* ROW 2: DOCUMENTS */}
              <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10 -mt-2">
                {demoNodes.slice(1, 4).map((node) => (
                  <div key={node.id} className="h-full">
                    <EvidenceNode {...node} selected={selectedNode === node.id} onClick={() => setSelectedNode(node.id)} className="h-full" />
                  </div>
                ))}
              </div>

              {/* CONNECTION: DOCS -> CONFLICT */}
              <div className="w-full flex mt-6 relative z-0">
                 <div className="absolute left-[16.6%] top-0 w-px h-8 bg-gradient-to-b from-[#818cf8] to-[#f59e0b]" />
                 <div className="absolute left-[50%] top-0 w-px h-8 bg-gradient-to-b from-[#818cf8] to-[#f59e0b]" />
              </div>
              <div className="w-[33.4%] h-px bg-[#f59e0b] relative -ml-[33.4%] mt-8">
                 <div className="absolute left-1/2 top-0 w-px h-6 bg-[#f59e0b]" />
              </div>
              <div className="w-full flex justify-center -ml-[33.4%] relative z-20 mt-6">
                 <span className="text-[10px] text-[#d97706] font-semibold bg-[#fffbeb] px-3 py-1 rounded-full shadow-sm border border-[#fde68a] flex items-center gap-1 absolute -mt-9">
                   <AlertCircle className="w-3 h-3" /> conflict detected
                 </span>
              </div>

              {/* ROW 3: CONFLICT */}
              <div className="w-full max-w-sm -ml-[33.4%] relative z-10 -mt-2">
                <EvidenceNode {...demoNodes[4]} selected={selectedNode === demoNodes[4].id} onClick={() => setSelectedNode(demoNodes[4].id)} />
              </div>

            </div>
          ) : (
            <div className="relative max-w-2xl mx-auto pl-8 border-l-2 border-[#bfdbfe] space-y-8 pb-8">
              
              <div className="relative">
                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-[#eff6ff] border-4 border-[#3b82f6] shadow-sm top-1" />
                <p className="text-[11px] font-black text-[#2563eb] uppercase tracking-wider mb-2">January 2026</p>
                <div className="w-full max-w-md">
                  <EvidenceNode {...demoNodes[0]} selected={selectedNode === demoNodes[0].id} onClick={() => setSelectedNode(demoNodes[0].id)} />
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-[#fef3c7] border-4 border-[#f59e0b] shadow-sm top-1" />
                <p className="text-[11px] font-black text-[#d97706] uppercase tracking-wider mb-2 flex items-center gap-2">
                  1 February 2026 <span className="bg-[#fffbeb] px-1.5 py-0.5 rounded border border-[#fde68a] text-[9px]">Conflict</span>
                </p>
                <div className="w-full max-w-md">
                  <EvidenceNode {...demoNodes[1]} selected={selectedNode === demoNodes[1].id} onClick={() => setSelectedNode(demoNodes[1].id)} />
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-[#eef2ff] border-4 border-[#6366f1] shadow-sm top-1" />
                <p className="text-[11px] font-black text-[#4f46e5] uppercase tracking-wider mb-2">Late February 2026</p>
                <div className="w-full max-w-md">
                  <EvidenceNode {...demoNodes[2]} selected={selectedNode === demoNodes[2].id} onClick={() => setSelectedNode(demoNodes[2].id)} />
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-[#eef2ff] border-4 border-[#6366f1] shadow-sm top-1" />
                <p className="text-[11px] font-black text-[#4f46e5] uppercase tracking-wider mb-2">10 April 2026</p>
                <div className="w-full max-w-md">
                  <EvidenceNode {...demoNodes[3]} selected={selectedNode === demoNodes[3].id} onClick={() => setSelectedNode(demoNodes[3].id)} />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 -ml-1.5 w-3 h-3 rounded-full bg-[#bfdbfe]" />
            </div>
          )}

          <div className="mt-12 flex flex-wrap gap-4 text-[11px] text-[#64748b] justify-center relative z-10 bg-white/60 p-2 rounded-xl backdrop-blur-sm border border-[#e2e8f0] max-w-fit mx-auto">
            {[
              { color: '#3b82f6', label: 'User Statement' },
              { color: '#6366f1', label: 'Document Source' },
              { color: '#f59e0b', label: 'Conflict / Gap' },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full shadow-sm" style={{ background: color }} />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* DETAIL PANEL */}
        <div className="w-full lg:w-96 flex flex-col bg-white">
          {active ? (
            <>
              <div className="p-6 border-b border-[#e2e8f0] flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#eff6ff] flex items-center justify-center border border-[#bfdbfe]">
                    <Search className="w-4 h-4 text-[#2563eb]" />
                  </div>
                  <p className="text-[11px] font-bold text-[#64748b] uppercase tracking-widest">Inspection Detail</p>
                </div>
                
                <h3 className="text-xl font-bold text-[#0f172a] mb-3">{active.title}</h3>
                <p className="text-[14px] text-[#475569] leading-relaxed mb-6">{active.body}</p>

                {active.excerpt && (
                  <div className="mb-5">
                    <p className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2 px-1">Extracted Text</p>
                    <div className="p-4 rounded-xl bg-[#f8faff] border border-[#e2e8f0] shadow-inner relative">
                      <div className="absolute top-0 left-0 w-1 h-full bg-[#3b82f6] rounded-l-xl opacity-50" />
                      <p className="text-[12.5px] font-mono text-[#334155] leading-relaxed relative z-10">&ldquo;{active.excerpt}&rdquo;</p>
                    </div>
                  </div>
                )}

                {active.source && (
                  <div>
                    <p className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2 px-1">Source Origin</p>
                    <div className="flex items-start gap-2 text-[12.5px] text-[#0f172a] font-medium bg-[#f1f5f9] p-3 rounded-lg border border-[#e2e8f0]">
                      <Info className="w-4 h-4 mt-0.5 shrink-0 text-[#64748b]" />
                      <span>{active.source}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-3 bg-[#f8faff]">
                <Link href="/clarify" className="block">
                  <button className="w-full btn-primary py-3.5 rounded-xl text-[14px] font-semibold shadow-md hover:shadow-lg">Clarify This Conflict</button>
                </Link>
                <Link href="/dashboard" className="block">
                  <button className="w-full btn-secondary py-3 rounded-xl text-[14px] font-medium border-[#cbd5e1] hover:border-[#94a3b8]">Go to Dashboard</button>
                </Link>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8 text-center bg-[#f8faff]">
              <div>
                <GitBranch className="w-12 h-12 text-[#cbd5e1] mx-auto mb-4 opacity-50" />
                <p className="text-[14px] font-medium text-[#64748b]">Select any node on the left<br/>to inspect its details.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex justify-between items-center animate-fade-in-up delay-200">
        <Link href="/upload">
          <button className="btn-secondary px-6 py-2.5 rounded-xl text-[13px] font-medium">&larr; Back to Upload</button>
        </Link>
        <Link href="/clarify">
          <button className="btn-primary px-7 py-2.5 rounded-xl text-[13px] font-semibold inline-flex items-center gap-2">
            Resolve Conflicts <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </div>
  );
}