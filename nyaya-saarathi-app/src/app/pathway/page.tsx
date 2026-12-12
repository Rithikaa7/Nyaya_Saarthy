"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, ShieldAlert, CheckCircle2, FileText, HelpCircle, Plus } from 'lucide-react';
import { useCaseStore } from '@/store/CaseContext';

const PRESET_PATHWAYS = [
  { id: 'unpaid-wages', title: 'Unpaid Wages', desc: 'Preparation for approaching labour authorities or legal aid.' },
  { id: 'wrongful-termination', title: 'Wrongful Termination', desc: 'Disputes regarding sudden job loss without notice.' },
  { id: 'workplace-injury', title: 'Workplace Injury', desc: 'Claims for compensation following an injury at work.' },
  { id: 'provident-fund', title: 'PF / Gratuity', desc: 'Issues with withdrawal or settlement of statutory benefits.' }
];

export default function PathwayPage() {
  const { pathway, requirements } = useCaseStore();
  const [selected, setSelected] = useState<string>('unpaid-wages');
  const [customInput, setCustomInput] = useState('');
  const [customPathways, setCustomPathways] = useState<{id: string, title: string, desc: string}[]>([]);
  const [isAddingCustom, setIsAddingCustom] = useState(false);

  const handleAddCustom = () => {
    if (customInput.trim()) {
      const newId = `custom-${Date.now()}`;
      setCustomPathways([...customPathways, {
        id: newId,
        title: customInput.trim(),
        desc: 'Custom pathway defined by user.'
      }]);
      setSelected(newId);
      setCustomInput('');
      setIsAddingCustom(false);
    }
  };

  const currentPathwayName = PRESET_PATHWAYS.find(p => p.id === selected)?.title || 
                             customPathways.find(p => p.id === selected)?.title || 
                             pathway.name;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 md:px-6">
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] mb-4">
          <MapPin className="w-3 h-3" /> Step 3 of 10 — Pathway Selection
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-2">
          Choose a Preparation Pathway
        </h1>
        <p className="text-[#475569] text-[15px] leading-relaxed max-w-2xl">
          Based on your story, we recommend the <strong>Unpaid Wages</strong> pathway. 
          Requirements are sourced from official Legal Services Authority guidelines.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-3 animate-fade-in-up delay-100 flex flex-col max-h-[600px]">
          <div className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2 px-1 shrink-0">Available Pathways</div>
          
          <div className="space-y-3 overflow-y-auto pr-2 pb-2 flex-1">
            {[...PRESET_PATHWAYS, ...customPathways].map(p => (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selected === p.id
                    ? 'bg-[#eff6ff] border-[#2563eb] shadow-[0_0_0_1px_rgba(37,99,235,1)]'
                    : 'bg-white border-[#e2e8f0] hover:border-[#bfdbfe]'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`font-bold ${selected === p.id ? 'text-[#1d4ed8]' : 'text-[#0f172a]'}`}>{p.title}</h3>
                  {selected === p.id && <CheckCircle2 className="w-4 h-4 text-[#2563eb] shrink-0 ml-2" />}
                </div>
                <p className="text-[12px] text-[#64748b] line-clamp-2">{p.desc}</p>
              </button>
            ))}
          </div>

          <div className="shrink-0 pt-2 border-t border-[#e2e8f0]">
            {!isAddingCustom ? (
              <button 
                onClick={() => setIsAddingCustom(true)}
                className="w-full text-left p-4 rounded-xl border border-dashed border-[#cbd5e1] hover:border-[#3b82f6] bg-[#f8faff] hover:bg-[#eff6ff] text-center transition-all group"
              >
                <Plus className="w-4 h-4 text-[#94a3b8] group-hover:text-[#2563eb] mx-auto mb-1 transition-colors" />
                <span className="text-[12px] font-medium text-[#64748b] group-hover:text-[#3b82f6] transition-colors">Add Custom Pathway</span>
              </button>
            ) : (
              <div className="p-4 rounded-xl border border-[#2563eb] bg-[#eff6ff] shadow-sm">
                <p className="text-[11px] font-bold text-[#1d4ed8] uppercase mb-2">Custom Pathway Name</p>
                <input 
                  type="text" 
                  autoFocus
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
                  placeholder="e.g. Pension Dispute"
                  className="input-base w-full p-2.5 rounded-lg text-[13px] mb-3"
                />
                <div className="flex gap-2">
                  <button onClick={handleAddCustom} className="flex-1 btn-primary py-2 rounded-lg text-[12px]">Add</button>
                  <button onClick={() => setIsAddingCustom(false)} className="flex-1 btn-secondary py-2 rounded-lg text-[12px]">Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 animate-fade-in-up delay-200 h-full">
          <div className="glass rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-[0.03] pointer-events-none">
              <FileText className="w-32 h-32" />
            </div>

            <div className="flex items-start justify-between mb-6 relative z-10">
              <div>
                <h2 className="text-xl font-bold text-[#0f172a] mb-1">{currentPathwayName} Pathway</h2>
                <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#3b82f6]" />
                  {selected.startsWith('custom-') ? 'Source: Custom User Entry' : `Source: ${pathway.authority} · ${pathway.reviewStatus}`}
                </div>
              </div>
              {!selected.startsWith('custom-') && (
                <a href="#" className="text-[11px] font-semibold text-[#2563eb] hover:underline bg-[#eff6ff] px-2 py-1 rounded-md">View Source URL</a>
              )}
            </div>

            <div className="flex-1 relative z-10">
              <p className="text-[13px] font-bold text-[#475569] uppercase tracking-wider mb-3">Preparation Checklist</p>
              
              {selected.startsWith('custom-') ? (
                <div className="p-6 rounded-xl border border-dashed border-[#bfdbfe] bg-[#f8faff] text-center">
                  <FileText className="w-8 h-8 text-[#93c5fd] mx-auto mb-3" />
                  <p className="text-[14px] font-bold text-[#0f172a] mb-1">Custom Pathway Active</p>
                  <p className="text-[13px] text-[#64748b] max-w-sm mx-auto">
                    You have selected a custom pathway. The system will adapt to extract general facts and timelines from your documents without a rigid predefined checklist.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {requirements.map((req, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#f8faff] border border-[#e2e8f0] flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#eef2ff] text-[#3b82f6] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-[#0f172a] mb-0.5">{req.title}</p>
                        <p className="text-[12px] text-[#64748b] leading-relaxed">{req.description}</p>
                        {req.needsHuman && (
                          <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#7c3aed] bg-[#f3e8ff] px-2 py-0.5 rounded-full">
                            <HelpCircle className="w-3 h-3" /> Requires human confirmation
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 flex justify-end relative z-10 pt-4 border-t border-[#e2e8f0]">
              <Link href="/upload">
                <button className="btn-primary px-7 py-3 rounded-xl font-semibold inline-flex items-center gap-2 text-[14px]">
                  Confirm & Continue <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}